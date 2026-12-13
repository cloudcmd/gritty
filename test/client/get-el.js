import {test, stub} from 'supertape';
import getEl from '../../client/get-el.js';

test('gritty: get-el: object', (t) => {
    const el = {};
    
    t.equal(getEl(el), el, 'should return el');
    t.end();
});

test('gritty: get-el: string', (t) => {
    const el = 'hello';
    const querySelector = stub();
    
    globalThis.document = {
        querySelector,
    };
    
    getEl(el);
    
    delete globalThis.document;
    
    t.calledWith(querySelector, [el], 'should call querySelector');
    t.end();
});
