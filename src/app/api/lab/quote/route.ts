import { products } from "../sample";

export async function POST(req:Request){
  if(!req.headers.get("content-type")?.startsWith("application/json"))
    return Response.json({error:"Use application/json."},{status:415});
  if(Number(req.headers.get("content-length"))>2048)
    return Response.json({error:"Body too large."},{status:413});
  const input=await req.json().catch(()=>null);
  if(!input || !Number.isInteger(input.product_id) || !Number.isInteger(input.quantity) || input.quantity<1 || input.quantity>20)
    return Response.json({error:"Use an integer product_id and quantity from 1 to 20."},{status:400});
  const product=products.find(p=>p.id===input.product_id);
  if(!product)return Response.json({error:"Unknown product. Try 11, 12 or 13."},{status:404});
  return Response.json({product,quantity:input.quantity,total:product.price*input.quantity,currency:"INR"});
}