type DestinationGuide = {
  headline: string;
  overview: string;
  decisions: readonly { title: string; description: string }[];
  bring: string;
};

export const destinationGuides: Record<string, DestinationGuide> = {
  "united-kingdom": {
    headline: "Give your UK plans a clear direction",
    overview: "A university shortlist, an expansion plan and an investment brief each call for different conversations. Start by identifying the outcome you want in the UK, then compare locations, costs and timing against that goal.",
    decisions: [
      { title: "Course and city", description: "Compare the course structure, institution and living costs together. Two offers with similar tuition can lead to very different budgets." },
      { title: "Business purpose", description: "Describe the customers, partners or operations you want to reach. A market visit and a long-term expansion require different plans." },
      { title: "Investment objectives", description: "Clarify whether the priority is an investment opportunity, longer-term mobility or family planning, and prepare questions for each goal." },
    ],
    bring: "Bring your preferred intake and course shortlist, or a one-page summary of your business or investment objectives.",
  },
  canada: {
    headline: "Make a plan that fits your profile",
    overview: "Canada may be on your shortlist for study, career mobility, business or investment. Decide which outcome matters first, then compare the locations you would realistically consider and the timeline you can work with.",
    decisions: [
      { title: "Province and city", description: "Compare housing costs, commute, family needs and proximity to the institutions or employers you are considering." },
      { title: "Study or career", description: "Map your academic background or professional experience to your next goal. Bring your preferred programmes or occupations to the discussion." },
      { title: "Business or investment", description: "Summarise your business track record, operating plans or investment objectives, and identify the questions that need specialist review." },
    ],
    bring: "Bring a recent CV, education summary, preferred provinces and the timeframe in which you hope to move.",
  },
  europe: {
    headline: "Compare countries before choosing a route",
    overview: "Europe is a starting point for comparison. Narrow your shortlist by country and city, since language, costs, documentation and timelines can differ considerably between destinations.",
    decisions: [
      { title: "Language and study format", description: "Check the teaching language, course structure and everyday language needs for each institution you shortlist." },
      { title: "Market and operating base", description: "For business expansion, compare where your customers and partners are based with where you would need to operate." },
      { title: "Country-specific planning", description: "Prepare a separate budget and timeline for each option. Review investment and mobility questions at country level." },
    ],
    bring: "Bring two or three countries to compare, a preferred language of study or business, and an approximate budget.",
  },
  australia: {
    headline: "Connect your next move to a longer-term goal",
    overview: "Start with what you want to achieve in Australia, whether that is a qualification, a career move, business expansion or investment. A clear goal makes it easier to compare cities, costs and realistic timelines.",
    decisions: [
      { title: "Study location", description: "Compare course delivery, campus location and living costs. Include travel and accommodation when estimating your first year." },
      { title: "Professional background", description: "List your qualifications, recent duties and experience. This gives the adviser a clearer basis for discussing your career plans." },
      { title: "Business or investment brief", description: "Explain your sector, planned level of involvement and the outcome you expect. Keep finances and family plans part of that discussion." },
    ],
    bring: "Bring your qualifications, recent work history and a shortlist of cities, programmes or business interests.",
  },
  china: {
    headline: "Shortlist programmes that suit your studies",
    overview: "For study in China, begin with the subject, qualification level and teaching language you want. Compare university offers alongside the practical costs of living and studying in the city.",
    decisions: [
      { title: "Language of instruction", description: "Confirm teaching and assessment language with each university, and consider the language support you would want outside the classroom." },
      { title: "Funding and costs", description: "Compare tuition, housing, travel and any funding you are considering. Make a budget that also works if funding is lower than expected." },
      { title: "Application preparation", description: "Keep transcripts, qualifications and programme details together so you can check each institution’s requirements and dates." },
    ],
    bring: "Bring your latest transcripts, preferred subject and teaching language, and any universities or scholarships you have shortlisted.",
  },
  "united-states": {
    headline: "Build a university shortlist you can compare",
    overview: "Start with your academic objective and budget. Comparing programmes by curriculum, campus location and total cost gives you a better basis for deciding where to apply.",
    decisions: [
      { title: "Academic fit", description: "Compare courses, research interests and the format of study. Note the features you would consider essential for your degree." },
      { title: "Funding plan", description: "Separate tuition from housing, insurance, transport and travel. Record any scholarship or departmental funding deadlines separately." },
      { title: "Application calendar", description: "Track institution deadlines and the material each asks for, including transcripts, references and any required tests." },
    ],
    bring: "Bring your qualification history, intended degree level, a proposed intake and any university deadlines you already know.",
  },
  turkey: {
    headline: "Decide what you want to achieve in Turkey",
    overview: "A study plan, a business presence and an investment decision each involve different priorities. Establish the purpose of your move before comparing cities, institutions or potential commercial opportunities.",
    decisions: [
      { title: "University shortlist", description: "Check the teaching language, campus location and course content against what you want from your qualification." },
      { title: "Local business needs", description: "Map where potential customers, suppliers or partners are based, and decide what presence you would actually need." },
      { title: "Investment review", description: "Outline the investment type, time horizon and level of involvement you are comfortable with before reviewing options." },
    ],
    bring: "Bring your preferred cities and a short summary of your education, business or investment goal.",
  },
  malaysia: {
    headline: "Compare study and business options side by side",
    overview: "A clear reason for choosing Malaysia can help narrow a broad shortlist. For education, look at the course and awarding institution. For business and investment, start with the market or opportunity you want to evaluate.",
    decisions: [
      { title: "Course and qualification", description: "Compare curriculum, delivery location and who awards the qualification, especially when considering a programme across multiple campuses." },
      { title: "Budget by location", description: "Estimate tuition or operating costs alongside housing, local transport and travel." },
      { title: "Commercial objective", description: "State whether you want to explore a market, establish operations or assess an investment, and what would make the option worthwhile." },
    ],
    bring: "Bring course links or a brief commercial proposal, plus your budget range and intended start date.",
  },
  "caribbean-states": {
    headline: "Start with a country-by-country comparison",
    overview: "Treat the Caribbean as a region to shortlist. Compare each country separately and identify the business or investment objective that prompted your enquiry.",
    decisions: [
      { title: "Country shortlist", description: "List the jurisdictions you are considering and the reasons each one fits your commercial or mobility goals." },
      { title: "Costs and commitments", description: "Prepare questions about total costs, time horizon and ongoing responsibilities for any option under review." },
      { title: "Family and mobility goals", description: "Record who is included in your plans and which outcomes matter to each person before comparing options." },
    ],
    bring: "Bring your shortlist, budget range and the questions you want to raise about business, residency or citizenship where applicable.",
  },
  azerbaijan: {
    headline: "Define the commercial case first",
    overview: "If you are considering Azerbaijan for business or investment, put your proposed activity in writing. A clear brief makes it easier to discuss the local connections, costs and timelines that matter to your decision.",
    decisions: [
      { title: "Operating plan", description: "Summarise your sector, customers and intended level of involvement. Identify which activities would need to happen locally." },
      { title: "Location and relationships", description: "Identify the cities or partners relevant to your plan and list what you still need to verify about each." },
      { title: "Investment scope", description: "Separate your commercial objectives from any mobility goals and note the independent advice you may need." },
    ],
    bring: "Bring a short business profile, the activity you are considering and a proposed investment timeline.",
  },
  singapore: {
    headline: "Decide what a Singapore presence needs to do",
    overview: "A regional operating base and an investment opportunity are different projects. Define what you expect to accomplish in Singapore and how it fits into your wider business plans.",
    decisions: [
      { title: "Regional operations", description: "Explain which customers or markets you want to reach and what work you would carry out from Singapore." },
      { title: "Resources and timeline", description: "Estimate your operating budget, staffing needs and target milestones before you compare possible approaches." },
      { title: "Investment objectives", description: "Describe the opportunity you want to evaluate and how much involvement you expect, including questions for an independent adviser." },
    ],
    bring: "Bring a business or investment brief, the markets you serve and your expected timeline for taking the next step.",
  },
};
