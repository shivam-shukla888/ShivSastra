// Shared fixtures for the public lab, independent of account and commerce data.
export const customers = [
  {id:1,name:"Mira",city:"Lucknow"},
  {id:2,name:"Kabir",city:"Delhi"},
];
export const orders = [
  {id:101,customer_id:1,status:"Preparing"},
  {id:102,customer_id:2,status:"Delivered"},
  {id:103,customer_id:1,status:"Accepted"},
];
export const items = [
  {order_id:101,product_id:11,quantity:2},
  {order_id:101,product_id:12,quantity:1},
  {order_id:102,product_id:13,quantity:2},
  {order_id:103,product_id:12,quantity:2},
  {order_id:103,product_id:13,quantity:1},
];
export const products = [
  {id:11,name:"Paneer roll",price:120},
  {id:12,name:"Lime soda",price:60},
  {id:13,name:"Veg biryani",price:180},
];

export function trace(id:number){
  const order=orders.find(o=>o.id===id);
  if(!order)return null;
  const customer=customers.find(c=>c.id===order.customer_id)!;
  const lines=items.filter(i=>i.order_id===id);
  const menu=products.filter(p=>lines.some(l=>l.product_id===p.id));
  const total=lines.reduce((sum,l)=>sum+l.quantity*products.find(p=>p.id===l.product_id)!.price,0);
  return {order,customer,items:lines,products:menu,total,currency:"INR"};
}
