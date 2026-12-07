import { beanDirectory, beanPairPath } from './comparison-paths.mjs';
import { selectBeanPairs, type BeanTraits } from './bean-matchup-suggestions';

export function createBeanPairPicker(nav: HTMLElement) {
  const features: {left:string; right:string; question:string}[] = JSON.parse(nav.dataset.features!);
  const first = nav.querySelector<HTMLSelectElement>('[data-first-bean]')!;
  const second = nav.querySelector<HTMLSelectElement>('[data-second-bean]')!;
  const selected = nav.querySelector<HTMLAnchorElement>('[data-selected-bean-pair]')!;
  const picker = nav.querySelector<HTMLElement>('[data-bean-pair-picker]')!;
  const list = nav.querySelector<HTMLUListElement>('[data-bean-pair-links]')!;
  const single = nav.querySelector<HTMLAnchorElement>('[data-single-bean]')!;
  const local = (path: string) => nav.dataset.base + path.slice(1);
  let options: BeanTraits[] = [];
  let preferred: {left:string; right:string}[] = [];

  function syncLink() {
    const a = first.selectedOptions[0];
    const b = second.selectedOptions[0];
    if (!a || !b) return;
    selected.href = local(beanPairPath(a.value,b.value));
    selected.setAttribute('aria-label','Compare '+a.text+' and '+b.text);
  }
  function syncSecond() {
    const previous = second.value;
    const remaining = options.filter(bean => bean.id !== first.value);
    const closest = preferred.find(pair => pair.left === first.value || pair.right === first.value);
    const suggestion = closest?.left === first.value ? closest.right : closest?.left;
    const next = remaining.some(bean => bean.id === previous) ? previous : suggestion ?? remaining[0]?.id;
    second.replaceChildren(...remaining.map(bean => new Option(bean.name, bean.id, false, bean.id === next)));
    syncLink();
  }
  first.addEventListener('change',syncSecond);
  second.addEventListener('change',syncLink);

  return (matches: BeanTraits[], filtered: boolean) => {
    options = matches;
    nav.hidden = !matches.length;
    if (!matches.length) return;
    const pairs = selectBeanPairs(matches,features,filtered ? 3 : features.length);
    preferred = pairs;
    list.hidden = !pairs.length;
    list.replaceChildren(...pairs.map(pair => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = local(pair.path);
      link.textContent = pair.label;
      item.append(link);
      if (pair.question) {
        const detail = document.createElement('p');
        detail.textContent = pair.question;
        item.append(detail);
      }
      return item;
    }));
    single.hidden = matches.length !== 1;
    if (!single.hidden) {
      single.href = local(beanDirectory(matches[0].id));
      single.textContent = 'All '+matches[0].name+' comparisons';
    }
    picker.hidden = matches.length < 2 || (matches.length === 2 && pairs.length === 1);
    if (picker.hidden) return;
    const chosen = matches.some(bean => bean.id === first.value) ? first.value : pairs[0]?.left ?? matches[0].id;
    first.replaceChildren(...matches.map(bean => new Option(bean.name,bean.id,false,bean.id === chosen)));
    syncSecond();
  };
}
