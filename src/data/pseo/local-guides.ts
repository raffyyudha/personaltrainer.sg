import type { PseoPageData } from "./matrix";

type LocalGuide = Pick<PseoPageData, "h1" | "metaDesc" | "introParagraph" | "faqs">;

// Editorial content for existing URLs where Google selected a different page.
export const localGuides: Record<string, LocalGuide> = {
  "private-couple-training-dempsey-singapore": {
    h1: "Private Couple Training in Dempsey",
    metaDesc: "Train together in Dempsey with different exercises for each partner. Compare couple rates and ask DONN about a shared trial session.",
    introParagraph: "You can share a session even if one partner is new to strength training and the other already lifts. For a Dempsey booking, start with a time you can both keep and a space where two people can move comfortably. DONN can then plan which exercises you can share and where you need different equipment or rest periods.",
    faqs: [
      { question: "Can we work towards different goals?", answer: "Yes. For example, one partner might practise a movement with a light load while the other works on heavier sets. Tell DONN what each of you wants to achieve before the trial." },
      { question: "What should we confirm about the venue in Dempsey?", answer: "Check whether both partners and an external trainer can enter the facility together. If space is limited, describe the equipment and floor space so the session can be planned around alternating turns." }
    ]
  },
  "certified-weight-loss-shenton-way-singapore": {
    h1: "Choosing a Weight Loss Personal Trainer in Shenton Way",
    metaDesc: "Compare coaching credentials and plan weight loss sessions around office hours in Shenton Way. Ask about trial availability and training venues.",
    introParagraph: "If you work along Shenton Way, start by checking how much time you have between leaving the office and your next commitment. A lunch break that includes travel, changing and a shower leaves less time for coaching. Send your available time window and preferred venue when asking about a trial.",
    faqs: [
      { question: "How can I check a trainer’s qualifications?", answer: "Ask who will coach you, which qualifications they hold and how they have worked with clients whose schedules resemble yours. Ask to see current credentials before committing to a package." },
      { question: "Can I use my office gym?", answer: "Check the building’s rules on outside trainers and visitor registration. If access ends when the office closes, include that cut-off time in your enquiry." }
    ]
  },
  "weight-loss-near-aljunied-mrt-singapore": {
    h1: "Weight Loss Training Near Aljunied MRT",
    metaDesc: "Plan weight loss coaching near Aljunied MRT. Choose a convenient meeting point, compare session options and ask how progress is reviewed.",
    introParagraph: "If Aljunied MRT is part of your commute, choose a training space on the side of the station you normally use. The station is a reference point for arranging a session. Share the nearest street or estate and whether you prefer to train before work or on your way home.",
    faqs: [
      { question: "Where will we meet near Aljunied MRT?", answer: "Confirm the actual venue with DONN before setting off. Include the walking time from the station and ask about a sheltered alternative if you prefer outdoor sessions." },
      { question: "What can I compare after my first month?", answer: "Agree on a small set of measures during your trial. Examples include sessions completed, exercises you can perform confidently and how often you managed your planned activity between appointments." }
    ]
  },
  "at-home-home-condo-training-near-macpherson-mrt-singapore": {
    h1: "Home and Condo Personal Training Near MacPherson MRT",
    metaDesc: "Compare a home visit with a condo gym session near MacPherson MRT. Check space, access and equipment before booking a personal trainer.",
    introParagraph: "A home visit near MacPherson MRT can save the time spent reserving a shared gym. A condo gym may suit you better if you want access to weights or machines. Before choosing, check the space available at home and whether your estate permits external coaches.",
    faqs: [
      { question: "What information helps plan a home visit?", answer: "Describe the clear floor area, the equipment you already have and any noise restrictions. A nearby landmark is enough for an initial availability check." },
      { question: "What if my condo gym has a booking limit?", answer: "Confirm the entry procedure and the start and finish times with management. Share the booking window with DONN so you can agree on a suitable appointment before reserving the gym." }
    ]
  },
  "at-home-prenatal-postnatal-near-stevens-mrt-singapore": {
    h1: "Prenatal and Postnatal Home Training Near Stevens MRT",
    metaDesc: "Arrange a prenatal or postnatal coaching enquiry near Stevens MRT. Discuss home visits, scheduling and trainer experience before booking.",
    introParagraph: "When arranging a home visit near Stevens MRT, you may need a flexible start time, room for breaks or a quiet space away from household activity. Tell DONN whether you are enquiring about prenatal or postnatal coaching and ask about experience with your stage before choosing a session.",
    faqs: [
      { question: "Can I discuss the appointment before booking a package?", answer: "Use the enquiry link to ask about visit length, scheduling and what space the trainer needs. You can keep the first message to logistics and arrange a private conversation for personal details." },
      { question: "Who should I ask about returning to exercise?", answer: "Discuss readiness and any restrictions with your maternity care team. Before a session, explain any guidance you have received so the trainer can confirm whether the service is suitable." }
    ]
  }
};
