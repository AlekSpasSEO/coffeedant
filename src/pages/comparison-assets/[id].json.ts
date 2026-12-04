import { comparisonModels } from '../../lib/comparison-catalog';
export const prerender=true;
export const getStaticPaths=()=>comparisonModels.map(model=>({params:{id:model.id},props:{model}}));
export const GET=({props})=>new Response(JSON.stringify(props.model),{headers:{'Content-Type':'application/json; charset=utf-8'}});
