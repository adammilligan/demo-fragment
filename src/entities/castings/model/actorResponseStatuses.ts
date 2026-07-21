export type ActorResponseStatusId = 'pending' | 'approved' | 'rejected';

export type ActorResponseStatusOption = {
  id: ActorResponseStatusId;
  name: string;
};

export const ACTOR_RESPONSE_STATUSES: ReadonlyArray<ActorResponseStatusOption> =
  [
    { id: 'pending', name: 'Заявка подана' },
    { id: 'approved', name: 'Вы участвуете' },
    { id: 'rejected', name: 'Заявка отклонена' }
  ];
