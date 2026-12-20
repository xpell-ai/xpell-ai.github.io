import { XData } from '@xpell/core';

XData.set('orders', 1);
XData.set('orders', XData.get('orders') + 1);
console.log('Orders:', XData.get('orders'));
