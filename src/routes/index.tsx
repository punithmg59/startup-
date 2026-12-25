import { createFileRoute } from '@tanstack/react-router';
import { ReviewQueue } from '@/components/review-queue';
export const Route = createFileRoute('/')({
 validateSearch: (s:Record<string,unknown>):{q?:string;risk?:string;status?:string}=>({...(typeof s['q']==='string'?{q:s['q']}:{}),...(typeof s['risk']==='string'?{risk:s['risk']}:{}),...(typeof s['status']==='string'?{status:s['status']}:{})}),
 head:()=>({meta:[{title:'Review Queue · ExclusionIQ'},{name:'description',content:'Review illustrative negative keyword candidates with human-led protection and conflict checks.'},{property:'og:title',content:'Review Queue · ExclusionIQ'},{property:'og:description',content:'A demo search term exclusion workspace.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:ReviewQueue,
});