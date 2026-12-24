import { orders, trace } from "../sample";

export function GET(req:Request) {
  const id=new URL(req.url).searchParams.get("id");
  if(id===null)return Response.json({orders});
  if(!/^\d{1,6}$/.test(id))return Response.json({error:"Enter a numeric order ID."},{status:400});
  const order=trace(Number(id));
  return order?Response.json(order):Response.json({error:"Order not found. Try 101, 102 or 103."},{status:404});
}