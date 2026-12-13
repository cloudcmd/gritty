import path, {dirname} from 'node:path';
import {env} from 'node:process';
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
import rspack from '@rspack/core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dir = './client';
const browserslist = readFileSync(new URL('./.browserslistrc', import.meta.url), 'utf8')
    .split('\n')
    .filter(Boolean);
const isDev = env.NODE_ENV === 'development';

const dist = path.resolve(__dirname, 'dist');
const distDev = path.resolve(__dirname, 'dist-dev');
const devtool = isDev ? 'eval' : 'source-map';
const notEmpty = (a) => a;
const clean = (array) => array.filter(notEmpty);

const rules = clean([
    !isDev && {
        test: /\.js$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
            env: {
                targets: browserslist,
            },
        },
        type: 'javascript/auto',
    }, {
        test: /\.css$/,
        use: [
            'style-loader',
            'css-loader',
            'clean-css-loader',
        ],
    }]);

export default {
    devtool,
    entry: {
        gritty: `${dir}/gritty.js`,
    },
    output: {
        library: {
            name: 'gritty',
            type: 'var',
            export: 'default',
        },
        filename: '[name].js',
        path: isDev ? distDev : dist,
        pathinfo: isDev,
        devtoolModuleFilenameTemplate,
    },
    module: {
        rules,
    },
    plugins: [
        new rspack.ProgressPlugin(),
    ],
    performance: {
        maxEntrypointSize: 600_000,
        maxAssetSize: 600_000,
    },
    optimization: {
        minimize: true,
        minimizer: [
            new rspack.SwcJsMinimizerRspackPlugin(),
            new rspack.LightningCssMinimizerRspackPlugin(),
        ],
    },
};

function devtoolModuleFilenameTemplate(info) {
    const resource = info.absoluteResourcePath.replace(__dirname + path.sep, '');
    return `file://gritty/${resource}`;
}
