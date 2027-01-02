/** Reads a plan and add-ons from a URL. Only IDs and quantities are accepted, so prices always come from src/data. */
import { findPlan, isService, planTitle, services, usd, type ServiceId } from '../data/pricing';
import { addonsFor, type AddOn } from '../data/addons';
import { amount, fromParams, settle, toParams, total } from './quote';

export function readSelection(params: URLSearchParams) {
  const plan = findPlan(params.get('plan'));
  const asked = params.get('service');
  const service: ServiceId | undefined = plan?.service ?? (isService(asked) ? asked : undefined);
  // AI search isn't a service with its own plans, so it can sit next to a plan from either one.
  const help = asked === 'ai' ? 'ai' : service;
  const available: AddOn[] = service ? addonsFor(service) : [];
  const { selected, dropped } = settle(available, Boolean(plan), fromParams(params, available));
  const chosen = available.filter((a) => selected.has(a.id)).map((a) => {
    const quantity = selected.get(a.id)!;
    const suffix = a.kind === 'monthly' ? ' per month' : ' one-time';
    return { ...a, quantity, label: `${a.name}${quantity > 1 ? ` x ${quantity}` : ''}`, cost: `${amount(a.price * quantity, Boolean(a.from))}${suffix}` };
  });
  const sum = total(available, plan?.price ?? 0, selected);
  const query = toParams(selected).toString();
  return {
    plan, service, help, chosen, dropped, query,
    title: plan && planTitle(plan),
    price: plan && `${usd(plan.price)}/month`,
    monthly: amount(sum.monthly, sum.monthlyFrom),
    oneTime: amount(sum.oneTime, sum.oneTimeFrom),
    hasMonthly: sum.monthly > 0,
    hasOneTime: sum.oneTime > 0,
    editHref: service && `${services[service].pricingPath}?${[plan ? `plan=${plan.id}` : 'plan=', query].filter(Boolean).join('&')}#add-ons`,
  };
}
export type Selection = ReturnType<typeof readSelection>;
