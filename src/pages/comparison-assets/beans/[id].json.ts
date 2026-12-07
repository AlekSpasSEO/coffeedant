import { beanModels } from '../../../lib/bean-comparisons';

export const prerender = true;
export const getStaticPaths = () => beanModels.map(model => ({
  params: { id: model.id }, props: { model },
}));
export const GET = ({ props }) => Response.json(props.model);
