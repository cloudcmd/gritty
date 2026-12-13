import {test} from 'supertape';
import getHost from '../../client/get-host.js';

test('gritty: get-host: origin', (t) => {
    const origin = 'http://localhost';
    
    globalThis.location = {
        origin,
    };
    
    delete globalThis.location;
    
    t.equal(getHost(), origin, 'should return origin');
    t.end();
});

test('gritty: get-host: no origin', (t) => {
    globalThis.location = {
        protocol: 'http:',
        host: 'localhost',
    };
    
    delete globalThis.location;
    
    t.equal(getHost(), 'http://localhost', 'should return host');
    t.end();
});
