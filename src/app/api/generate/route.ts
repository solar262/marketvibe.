import { NextResponse } from "next/server";
export const runtime="nodejs";
export const maxDuration=30;
type Vehicle={make:string;model:string;year:string;price:string;mileage:string;fuel:string;transmission:string;body:string;colour:string;registration:string;features:string;condition:string;dealer:string;location:string;website:string;tone:string;language:string};
const clean=(value:unknown,max=500)=>typeof value==="string"?value.trim().slice(0,max):"";
function starter(v:Vehicle){
 const name=[v.year,v.make,v.model].filter(Boolean).join(" ");
 const details=[v.colour,v.body,v.fuel,v.transmission].filter(Boolean).join(" · ");
 const extras=v.features?"\n\nEquipment noted by the dealer: "+v.features+".":"";
 const condition=v.condition?"\n\nCondition and history (as supplied): "+v.condition+".":"";
 const dealer=v.dealer?"\n\nContact "+v.dealer+(v.location?" in "+v.location:"")+" for further information.":"";
 const facts=name+(details?" — "+details:"")+". Asking price: "+v.price+". Mileage: "+v.mileage+"."+(v.registration?" Registration: "+v.registration+".":"")+extras+condition+dealer;
 const listingEn=name+" | "+v.price+"\n\nDiscover this "+name+", presented in a "+v.tone.toLowerCase()+" style.\n\n"+facts+"\n\nPlease contact the dealership to arrange a viewing, confirm availability and discuss any questions. Vehicle details are supplied by the seller and should be checked before purchase.";
 const listingDe=name+" | "+v.price+"\n\nEntdecken Sie diesen "+name+".\n\n"+facts+"\n\nBitte kontaktieren Sie das Autohaus, um einen Besichtigungstermin zu vereinbaren, die Verfügbarkeit zu bestätigen und offene Fragen zu klären. Die Fahrzeugangaben stammen vom Verkäufer und sollten vor dem Kauf überprüft werden.";
 const seoEn=name+" for sale at "+v.price+". "+v.mileage+" mileage, "+v.fuel.toLowerCase()+" engine and "+v.transmission.toLowerCase()+" transmission. Contact "+(v.dealer||"the dealership")+(v.location?" in "+v.location:"")+" for vehicle details and to arrange a viewing.";
 const seoDe=name+" zum Verkauf für "+v.price+". Laufleistung: "+v.mileage+". Kraftstoff: "+v.fuel+". Getriebe: "+v.transmission+". Kontaktieren Sie "+(v.dealer||"das Autohaus")+(v.location?" in "+v.location:"")+" für weitere Fahrzeugdetails und einen Besichtigungstermin.";
 const facebook="🚗 "+name+" — "+v.price+"\n\nA closer look at this "+v.year+" "+v.make+" "+v.model+". "+(details||"Contact us for the full specification.")+"\nMileage: "+v.mileage+(v.features?"\nHighlights: "+v.features:"")+"\n\nMessage us to ask a question or arrange a viewing.";
 const instagram=name+" ✨\n\n"+v.price+" | "+v.mileage+"\n"+details+"\n\nInterested? Send us a message to find out more or arrange a viewing.\n\n#UsedCars #CarSales #"+v.make.replace(/\s/g,"");
 const video="SHORT VIDEO SCRIPT (25–35 seconds)\n\n0–3s — Opening shot: front three-quarter view. On-screen: "+name+".\n\n3–10s — Walkaround: show exterior, wheels and interior. Voiceover: “Take a look at this "+name+".”\n\n10–20s — Show only confirmed features: "+(v.features||"film the cabin, dashboard and boot without making unverified claims")+".\n\n20–28s — Show mileage ("+v.mileage+") and asking price ("+v.price+").\n\nFinal shot — “Contact "+(v.dealer||"our team")+" to ask a question or arrange a viewing.”";
 const faqs="Q: What is the asking price?\nA: The supplied asking price is "+v.price+". Please confirm the current price with the dealership.\n\nQ: What is the mileage?\nA: The supplied mileage is "+v.mileage+".\n\nQ: Can I arrange a viewing?\nA: Contact "+(v.dealer||"the dealership")+(v.location?" in "+v.location:"")+" to discuss availability and arrange a suitable time.\n\nQ: Can you confirm the vehicle history and specification?\nA: Please contact the dealership for the vehicle documentation and confirmation of the specification.";
 const replyEn="Hello, thanks for your enquiry about the "+name+". The advertised price is "+v.price+" and the supplied mileage is "+v.mileage+".\n\nWe would be happy to help with your questions and discuss arranging a viewing. Please let us know what information you would like us to confirm.\n\nKind regards,\n"+(v.dealer||"The dealership team");
 const replyDe="Guten Tag, vielen Dank für Ihre Anfrage zum "+name+". Der angegebene Preis beträgt "+v.price+", die angegebene Laufleistung "+v.mileage+".\n\nGerne beantworten wir Ihre Fragen und besprechen einen möglichen Besichtigungstermin. Teilen Sie uns bitte mit, welche Informationen wir für Sie bestätigen dürfen.\n\nMit freundlichen Grüßen\n"+(v.dealer||"Ihr Autohaus-Team");
 const all:Record<string,string>={listing_en:listingEn,listing_de:listingDe,seo_en:seoEn,seo_de:seoDe,facebook,instagram,video,faqs,reply_en:replyEn,reply_de:replyDe};
 const keys=Object.keys(all).filter(k=>v.language==="both"||(v.language==="en"?!k.endsWith("_de"):!k.endsWith("_en")&&k!=="facebook"&&k!=="instagram"&&k!=="video"&&k!=="faqs"));
 return Object.fromEntries(keys.map(k=>[k,all[k]]));
}
export async function POST(request:Request){
 try{
  const body=await request.json();
  const v:Vehicle={make:clean(body.make,80),model:clean(body.model,100),year:clean(body.year,10),price:clean(body.price,40),mileage:clean(body.mileage,40),fuel:clean(body.fuel,40)||"Not supplied",transmission:clean(body.transmission,40)||"Not supplied",body:clean(body.body,40),colour:clean(body.colour,50),registration:clean(body.registration,20),features:clean(body.features,1200),condition:clean(body.condition,800),dealer:clean(body.dealer,100),location:clean(body.location,100),website:clean(body.website,200),tone:clean(body.tone,80)||"Professional and friendly",language:["en","de","both"].includes(body.language)?body.language:"both"};
  if(!v.make||!v.model||!v.year||!v.price||!v.mileage)return NextResponse.json({error:"Please provide make, model, year, asking price and mileage."},{status:400});
  const apiKey=process.env.OPENAI_API_KEY;
  if(apiKey){
   const prompt="Create a used-car dealer marketing pack in valid JSON. Return string fields listing_en, listing_de, seo_en, seo_de, facebook, instagram, video, faqs, reply_en, reply_de. Only include fields relevant to languages: "+v.language+". Use "+v.tone+" tone. Use UK English and natural standard German. Vehicle data (the only factual source): "+JSON.stringify(v)+". Never invent equipment, service history, ownership, warranty, MOT, accident history, condition, emissions, fuel economy or availability. If details are absent, do not claim them. Preserve all numbers and price exactly. Keep copy useful, specific and not exaggerated.";
   const response=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4o-mini",temperature:0.6,response_format:{type:"json_object"},messages:[{role:"system",content:"You write accurate used-car marketing copy. Never invent vehicle facts."},{role:"user",content:prompt}]})});
   if(!response.ok){console.error("Dealer Studio AI provider error",response.status);return NextResponse.json({error:"The AI writing service is temporarily unavailable. Please try again later."},{status:502});}
   const data=await response.json();const content=data.choices?.[0]?.message?.content;
   try{const parsed=JSON.parse(content);const sections:Record<string,string>={};for(const [key,value] of Object.entries(parsed)){if(typeof value==="string"&&value.trim())sections[key]=value.trim();}if(!Object.keys(sections).length)throw new Error("empty");return NextResponse.json({sections,mode:"ai"});}catch{return NextResponse.json({error:"The AI service returned an unexpected response. Please try again."},{status:502});}
  }
  return NextResponse.json({sections:starter(v),mode:"starter"});
 }catch{return NextResponse.json({error:"We could not read those vehicle details. Please check the form and try again."},{status:400});}
}