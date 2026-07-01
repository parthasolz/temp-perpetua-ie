import * as React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import CrossFitPage from './pages/CrossFit';
import Header from './component/Header/Header';
import Footer from './component/Footer/Footer';
import AnnouncementBanner from './component/AnnouncementBanner/AnnouncementBanner';
import SweatPage from './pages/Sweat';
import JustGym from './pages/JustGym';
import PersonalTraining from './pages/PersonalTraining';
import PostNatal from './pages/PostNatal';
import WorkforPerpetua from './pages/WorkforPerpetua';
import ContactUs from './pages/contact';
import OnlinePrograming from './pages/OnlinePrograming';
import Nutrition from './pages/Nutrition';
import Rumble from './pages/Rumble';
import Location from './pages/Location';
import RidePage from './pages/Ride';
import BlogListing from './pages/BlogListing';
import TimeTable from './pages/TimeTable';
import Pricing from './pages/Pricing';
import Studios from './pages/Studios';
import Mojo from './pages/Mojo';
import Application from './pages/Application';
import Highrox from './pages/Highrox';
import TermsConditions from './pages/TermsConditions';
import Corporate from './pages/Corporate';
import Membership from './pages/Membership';
import BlogDetails from './pages/BlogDetails';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TeamListing from './pages/TeamListing';
import Podcast from './pages/Podcast';
import Page404 from './pages/Page404';
import Shop from './pages/Shop';
import Scrolltotop from './ScrollToTop';
import TeamDetails from './pages/TeamDetails';
import FrontOfHouse from './pages/FrontOfHouse';
import CrossfitCoach from './pages/CrossfitCoach';
// import LadiesGroup from './pages/LadiesGroup';
import PrivateHire from './pages/PrivateHire';
import ResidentialServices from './pages/ResidentialServices';
import WOW from 'wowjs';
import InBody from './pages/InBody';
import SignUp from './pages/SignUp';
import Iconic from './pages/Iconic';
import Cancellation from './pages/Cancellation';
import WhatsappIcon from './component/WhatsappIcon/WhatsappIcon';
import TemporarilyLanding from './pages/TemporarilyLanding';
import ThankYou from './pages/ThankYou';
import TreadandshredLandingpage from './pages/TreadandshredLandingpage';
import RideFirsttimersLandingpage from './pages/RideFirsttimers';
import RumbleLandingPage from './pages/RumbleLandingPage';
import WindmillLocation from './pages/WindmillLocation';
import LennoxstreetLocation from './pages/LennoxstreetLocation';
import LandingPage from './pages/LandingPage';
import UnbrokinLandingpage from './LandingPage/UnbrokinLandingpage';
import Ride45Page from './pages/Ride45';
import JoinnowLandingpage from './pages/JoinnowLandingpage';
import CookieConsent from "react-cookie-consent";
import CookeiConsentBanner from './component/CookeiConsent/CookeiConsentBanner';
import ResolutionLandingpage from './LandingPage/ResolutionPacks';
import HealthBar from './pages/HealthBar';
import RideToRhythmride from './pages/RideToRhythmride';
import Career from './pages/Career';
import ValentinesTakeover from './LandingPage/ValentinesTakeover';
import UnbrokenPoweredByWhoop from './LandingPage/UnbrokenPoweredByWhoop ';
import FirstTimers from './pages/FirstTimers';
// import Rumble12Rounds from './pages/Rumble12Rounds';
import Golf from './pages/Golf';
import OurStudios from './pages/OurStudios';
import StudioClassDescriptions from './pages/StudioClassDescriptions';
import NewStudios from './pages/NewStudios';
import EasterBunnyBundles from './LandingPage/EasterBunnyBundles';
import SummerOpeningParties from './LandingPage/SummerOpeningParties';
import TreadAndShredInstructor from './pages/TreadAndShredInstructor';
// import FrontOfHouseLead from './pages/FrontOfHouseLead';
import Testimonials from './pages/Testimonials';
import Beginners from './pages/Beginners';
import DropIn from './pages/DropIn';
import Story from './pages/Story';
import HyroxFirstTimers from './pages/HyroxFirstTimers';
import HyroxSimulation from './LandingPage/HyroxSimulation';
import SummerClosingParty from './LandingPage/SummerClosingParty';
import BratSummer from './LandingPage/BratSummer';
import Ride45FirstTimers from './pages/Ride45FirstTimers';
import MarketingAndEventsManager from './pages/MarketingAndEventsManager';
import UnbrokenPoweredbyRAD from './LandingPage/UnbrokenPoweredbyRAD';
import Faqs from './pages/Faqs';
import RhythmRideLiquidDeath from './pages/RhythmRideLiquidDeath';
import CorporateFitnessManagment from './pages/CorporateFitnessManagment';
import ChristmasGiftVouchers from './pages/ChristmasGiftVouchers';
import BoxingAcademy from './pages/BoxingAcademy';
import UnbrokenPoweredByAlo from './LandingPage/UnbrokenPoweredByAlo';
import StudioMembership from './LandingPage/StudioMembership';
import HybridTraining from './pages/HybridTraining';
import HiitClasses from './pages/HiitClasses';
import Facilities from './pages/Facilities';
import IntroOffer from './LandingPage/IntroOffer';
import { loadGTM } from './utils/gtm';
import { loadFacebookPixel } from './utils/facebookPixel';
import { loadTikTokPixel } from './utils/tiktokPixel';
import { setGtagConsentDefaults, syncGtagConsent } from './utils/gtagConsent';
import { loadKlaviyo } from './utils/klaviyo';
import FollowersSale20k from './LandingPage/FollowersSale20k';
import FlyersIntroOffer from './LandingPage/FlyersIntroOffer';
import HyroxTrainingPlan from './LandingPage/HyroxTrainingPlan';
import SummerClosingPacks from './LandingPage/SummerClosingPacks';
import KickstarterPack from './LandingPage/KickstarterPack';
import SemiPrivatePersonalTraining from './pages/SemiPrivatePersonalTraining';
import Nwqfitness from './pages/Nwqfitness';
import BlackFridayDeal from './LandingPage/BlackFridayDeal';
import BlogListingNew from './pages/BlogListingNew';
import BlogDeatilsNew from './pages/BlogDeatilsNew';
import BlogByCategory from './pages/BlogByCategory';
import BlogBySearch from './pages/BlogBySearch';
import HyroxDublinEvent from './LandingPage/HyroxDublinEvent';
import MembershipRetention from './LandingPage/MembershipRetention';
import BlogAllList from './pages/BlogAllList';
import Audition from './LandingPage/Audition';
import BlogByCoach from './pages/BlogByCoach';
import SpeakToOurSalesTeam from './pages/SpeakToOurSalesTeam';
import WiltonPark from './pages/WiltonPark';
import PerpetuaAfterHours from './LandingPage/PerpetuaAfterHours';
import PersonalTrainingFreeConsultation from './pages/PersonalTrainingFreeConsultation';
import CrossFitFreeConsultation from './pages/CrossFitFreeConsultation';
import UnbrokenPoweredByRedBull from './LandingPage/UnbrokenPoweredByRedBull';
import StudioLead from './pages/StudioLead';
import StrengthTrainingProgram from './LandingPage/StrengthTrainingProgram';
import ConditioningProgram from './LandingPage/ConditioningProgram';
import BodybuildingProgram from './LandingPage/BodybuildingProgram';
import PrivateTeamBonding from './pages/PrivateTeamBonding';
import EmployeeStudioCredits from './pages/EmployeeStudioCredits';
import WellnessEvents from './pages/WellnessEvents';
import PerpetuaTraining from './pages/PerpetuaTraining';
import LocatonIntroOffer from './component/IsSticky/LocatonIntroOffer';
import ClaimOffer from './pages/ClaimOffer';
import CrossFitDublinSurvey from './pages/survey/CrossFitDublinSurvey';
import CrossFitAcademyServey from './pages/survey/CrossFitAcademyServey';
import PersonalTrainingServey from './pages/survey/PersonalTrainingServey';
import AcademyPreSignUp from './pages/survey/AcademyPreSignUp';
import StudioFeedbackSurvey from './pages/survey/StudioFeedbackSurvey';
import JustGymServey from './pages/survey/JustGymServey';
import HeadOfConceptServey from './pages/survey/HeadOfConceptServey';
import JustGymJoiningServey from './pages/survey/JustGymJoiningServey';
import CrossFitLandingPage from './pages/byLandingPage/CrossFitLandingPage';
import PersonalTrainingLandingPage from './pages/byLandingPage/PersonalTrainingLandingPage';
import JustGymLandingPage from './pages/byLandingPage/JustGymLandingPage';
import NutritionLandingPage from './pages/byLandingPage/NutritionLandingPage';
import HyroxLandingPage from './pages/byLandingPage/HyroxLandingPage';
import HyroxSimLandingPage from './pages/byLandingPage/HyroxSimLandingPage';
import IntroOfferLandingPage from './pages/byLandingPage/IntroOfferLandingPage';
import StrengthAndConditioningCoach from './pages/StrengthAndConditioningCoach';
import StrengthAndConditioningCoachForm from './component/Form/StrengthAndConditioningCoachForm';
import UnbrokenFuelledByOptimumNutrition from './LandingPage/UnbrokenFuelledByOptimumNutrition';

const CORPORATE_SUBDOMAIN = 'corporate.perpetua.ie';
const MAIN_DOMAIN = 'perpetua.ie';
const CORPORATE_ALLOWED_PATHS = new Set([
  '/',
  '/corporate-wellness',
  '/corporate-fitness-classes',
  '/corporate-gym-memberships',
  '/corporate-wellness-app',
  '/corporate-wellness-events',
  '/corporate-gym-management',
]);

function CorporateRouteGuard({ children, corporatePath = '' }) {
  const isProduction = process.env.NODE_ENV === 'production';
  const isCorporateSubdomain = window.location.hostname === CORPORATE_SUBDOMAIN;

  if (!isProduction || isCorporateSubdomain) {
    return children;
  }

  const corporateUrl = `https://${CORPORATE_SUBDOMAIN}${corporatePath}${window.location.search}${window.location.hash}`;
  window.location.replace(corporateUrl);
  return null;
}

function CorporateSubdomainAccessGuard({ children }) {
  const isProduction = process.env.NODE_ENV === 'production';
  const isCorporateSubdomain = window.location.hostname === CORPORATE_SUBDOMAIN;

  if (!isCorporateSubdomain) {
    return children;
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (CORPORATE_ALLOWED_PATHS.has(normalizedPath)) {
    return children;
  }

  if (isProduction) {
    const mainSiteUrl = `https://${MAIN_DOMAIN}${window.location.pathname}${window.location.search}${window.location.hash}`;
    window.location.replace(mainSiteUrl);
    return null;
  }

  return children;
}

class App extends React.Component {
  // Defining WOW 
  componentDidMount() {
    new WOW.WOW({
      live: true,
      offset: 0,
      mobile: true,
    }).init();

    this.handleUserInteraction = () => {
      // loadGTM('GTM-588XFN33');
      loadFacebookPixel('278113292891682');
      loadTikTokPixel('D094ATJC77U75NH4K4CG');
      if (window.location.pathname !== '/perpetua-flyer' && window.location.pathname !== '/windmill-lane' && window.location.pathname !== '/lennox-street' && window.location.hostname !== 'corporate.perpetua.ie' && window.location.pathname !== '/corporate-wellness' && window.location.pathname !== "/corporate-fitness-classes" && window.location.pathname !== "/corporate-gym-memberships" && window.location.pathname !== "/corporate-wellness-app" && window.location.pathname !== "/corporate-wellness-events" && window.location.pathname !== "/corporate-gym-management") {
        loadKlaviyo('SK4wNw');
      }
      setGtagConsentDefaults();

      const storedConsent = document.cookie
        .split('; ')
        .find(row => row.startsWith('_perpCookies='));
      if (storedConsent) {
        try {
          const consent = JSON.parse(decodeURIComponent(storedConsent.split('=')[1]));
          syncGtagConsent(consent);
        } catch (e) {}
      }

      // Remove all listeners after GTM is loaded
      window.removeEventListener('scroll', this.handleUserInteraction);
      window.removeEventListener('touchstart', this.handleUserInteraction);
      window.removeEventListener('click', this.handleUserInteraction);
      window.removeEventListener('keydown', this.handleUserInteraction);
    };

    window.addEventListener('scroll', this.handleUserInteraction, { once: true });
    window.addEventListener('touchstart', this.handleUserInteraction, { once: true });
    window.addEventListener('click', this.handleUserInteraction, { once: true });
    window.addEventListener('keydown', this.handleUserInteraction, { once: true });

  }

  componentWillUnmount() {
    // Ensure cleanup in case component is unmounted before interaction
    window.removeEventListener('scroll', this.handleUserInteraction);
    window.removeEventListener('touchstart', this.handleUserInteraction);
    window.removeEventListener('click', this.handleUserInteraction);
    window.removeEventListener('keydown', this.handleUserInteraction);
  }

  
  
  render() {
    const isCorporateSubdomain = window.location.hostname === CORPORATE_SUBDOMAIN;

    return (
      <>
        {/* <AnnouncementBanner /> */}
        <Header link="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131" targetBlank={true} />
        <Scrolltotop />
        <CorporateSubdomainAccessGuard>
          <Routes>
            <Route path="/" element={isCorporateSubdomain ? <Corporate /> : <Home />} />
          {/* <Route path="/about" element={<AboutUs />} /> */}
          <Route path="/tread-and-shred" element={<SweatPage />} />
          <Route path="/crossfit-dublin" element={<CrossFitPage />} />
          <Route path="/luxury-gym-dublin-city-centre" element={<JustGym />} />
          <Route path="/personal-training-dublin" element={<PersonalTraining />} />
          <Route path="/pregnancy-exercise-dublin" element={<PostNatal />} />
          <Route path="/work-for-perpetua" element={<WorkforPerpetua />} />
          <Route path="/online-gym-programming" element={<OnlinePrograming />} />
          <Route path="/nutrition-coaching-dublin" element={<Nutrition />} />
          <Route path="/location" element={<Location />} />
          <Route path="/boxing-class-dublin" element={<Rumble />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/spin-class-dublin" element={<RidePage />} />
          <Route path="/spin-studio-dublin" element={<Ride45Page />} />
          {/* <Route path="/blog" element={<BlogListing />} />
          <Route path='/blog/category/:category_id' element={<BlogListing />} />
          <Route path='/blog/by-coach/:coach_slug' element={<BlogListing />} />
          <Route path='/blog/search' element={<BlogListing />} />
          <Route path='/blog/:slug' element={<BlogDetails />} /> */}
          <Route path="/timetable" element={<TimeTable />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/pricing/:tab" element={<Pricing />} />
          {/* <Route path="/studios" element={<Studios />} /> */}
          <Route path="/fitness-classes-dublin" element={<NewStudios />} />
          <Route path="/mojo" element={<Mojo />} />
          <Route path="/application" element={<Application />} />
          <Route path="/hyrox-dublin" element={<Highrox />} />
          <Route path='/terms-condition' element={<TermsConditions />} />          
          {/* <Route path='/membership' element={<Membership />} /> */}
          <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route path='/podcast' element={<Podcast />} />
          <Route path='*' element={<Page404 />} />
          <Route path='/shop' element={<Shop />} />
          <Route path="/team" element={<TeamListing />} />
          <Route path="/team-:type" element={<TeamListing />} />
          <Route path='/team-:type/:slug' element={<TeamDetails />} />
          <Route path='/front-of-house' element={<FrontOfHouse />} />
          <Route path='/facilities' element={<Facilities />} />
          <Route path='/crossfit-coach' element={<CrossfitCoach />} />
          {/* <Route path='/ladies-gym-dublin' element={<LadiesGroup />} /> */}
          <Route path='/private-gym-hire-dublin' element={<PrivateHire />} />          
          <Route path='/inbody-scan-dublin' element={<InBody />} />
          <Route path='/sign-up' element={<SignUp />} />
          <Route path='/iconic' element={<Iconic />} />
          <Route path='/cancellation' element={<Cancellation />} />
          <Route path='/summer-party' element={<TemporarilyLanding />} />
          <Route path='/thank-you' element={<ThankYou />} />
          <Route path='/tread-and-shred-first-timers' element={<TreadandshredLandingpage />} />
          <Route path='/ride-first-timers' element={<RideFirsttimersLandingpage />} />
          <Route path='/rumble-first-timers' element={<RumbleLandingPage />} />
          <Route path='/windmill-lane' element={<WindmillLocation />} />
          <Route path='/lennox-street' element={<LennoxstreetLocation />} />
          <Route path='/join-the-guest-list' element={<LandingPage />} />
          <Route path='/unbroken-empowered-by-lululemon' element={<UnbrokinLandingpage />} />
          <Route path='/join-today' element={<JoinnowLandingpage />} />
          <Route path='/resolution-packs' element={<ResolutionLandingpage />} />
          <Route path="/ride" element={<RideToRhythmride />} />
          <Route path='/what-we-offer/health-bar' element={<HealthBar />} />
          <Route path='/careers' element={<Career />} />
          <Route path='/valentines-takeover' element={<ValentinesTakeover />} />
          <Route path='/unbroken-powered-by-whoop' element={<UnbrokenPoweredByWhoop />} />
          <Route path='/first-timers' element={<FirstTimers />} />
          {/* <Route path='/rumble-12-rounds' element={<Rumble12Rounds />} /> */}
          {/* <Route path='/golf-fitness-training-dublin' element={<Golf />} /> */}
          <Route path='/our-studios' element={<OurStudios />} />
          <Route path='/studio-class-descriptions' element={<StudioClassDescriptions />} />
          <Route path='/easter-bunny-bundles' element={<EasterBunnyBundles />} />
          <Route path='/summer-opening-parties' element={<SummerOpeningParties />} />
          <Route path='/treadandshred-instructor' element={<TreadAndShredInstructor />} />
          <Route path='/hyrox-simulation-dublin' element={<HyroxSimulation />} />
          {/* <Route path='/front-of-house-lead' element={<FrontOfHouseLead />} /> */}
          <Route path='/perpetua-testimonials' element={<Testimonials />} />
          <Route path='/crossfit-dublin/beginners' element={<Beginners />} />
          <Route path='/crossfit-dublin/drop-in' element={<DropIn />} />
          <Route path='/story' element={<Story />} />
          <Route path='/hyrox-first-timers' element={<HyroxFirstTimers />} />
          <Route path='/summer-closing-party' element={<SummerClosingParty />} />
          <Route path='/brat-themed-spin-class-dublin' element={<BratSummer />} />
          <Route path='/ride45-first-timers' element={<Ride45FirstTimers />} />
          {/* <Route path='/marketing-manager' element={<MarketingAndEventsManager />} /> */}
          <Route path='/unbroken-powered-by-rad' element={<UnbrokenPoweredbyRAD />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/rhythm-ride-liquid-death" element={<RhythmRideLiquidDeath />} />
          <Route path="/corporate-fitness-managment" element={<CorporateFitnessManagment />} />
          <Route path="/christmas-gift-cards" element={<ChristmasGiftVouchers />} />
          <Route path="/boxing-academy" element={<BoxingAcademy />} />
          <Route path='/unbroken-powered-by-alo' element={<UnbrokenPoweredByAlo />} />
          {/* <Route path='/studio-membership' element={<StudioMembership />} /> */}
          <Route path='/hybrid-training-dublin' element={<HybridTraining />} />
          <Route path='/hiit-classes-dublin' element={<HiitClasses />} />
          <Route path='/intro-offer' element={<IntroOffer />} />
          {/* <Route path='/20k-followers-sale' element={<FollowersSale20k />} /> */}
          <Route path='/perpetua-flyer' element={<FlyersIntroOffer />} />
          <Route path='/hyrox-training-plan' element={<HyroxTrainingPlan />} />
          <Route path='/summer-closing-packs' element={<SummerClosingPacks />} />
          {/* <Route path='/semi-private-personal-training' element={<SemiPrivatePersonalTraining />} /> */}
          <Route path='/small-group-personal-training-dublin' element={<SemiPrivatePersonalTraining />} />
          <Route path='/108126' element={<KickstarterPack />} />
          <Route path='/cancellation/nwqfitness' element={<Nwqfitness />} />
          <Route path='/black-friday-deal' element={<BlackFridayDeal />} />
          <Route path='/blog' element={<BlogListingNew />} />
          <Route path='/blog/all' element={<BlogAllList />} />
          <Route path='/blog/:slug' element={<BlogDeatilsNew />} />
          <Route path='/blog/category/:category_id' element={<BlogByCategory />} />
          <Route path='/blog/by-coach/:coach_slug' element={<BlogByCoach />} />
          <Route path='/blog/search/by=:query' element={<BlogBySearch />} />
          <Route path='/hyrox-dublin-event' element={<HyroxDublinEvent />} />
          <Route path='/membership-retention' element={<MembershipRetention />} />
          <Route path='/audition' element={<Audition />} />
          <Route path='/speak-to-our-sales-team' element={<SpeakToOurSalesTeam />} />
          <Route path='/wilton-park' element={<WiltonPark />} />
          <Route path='/perpetua-after-hours' element={<PerpetuaAfterHours />} />
          <Route path='/unbroken-powered-by-red-bull' element={<UnbrokenPoweredByRedBull />} />
          <Route path='/personal-training-free-consultation' element={<PersonalTrainingFreeConsultation />} />
          <Route path='/claim-offer' element={<ClaimOffer />} />
          <Route path='/crossFit-free-consultation' element={<CrossFitFreeConsultation />} />
          <Route path='/studio-lead' element={<StudioLead />} /> 
          <Route path='/strength-training-program' element={<StrengthTrainingProgram />} />
          <Route path='/conditioning-program' element={<ConditioningProgram />} />
          <Route path='/bodybuilding-program' element={<BodybuildingProgram />} />
          <Route path='/crossfit-dublin-survey' element={<CrossFitDublinSurvey />} />
          <Route path='/crossfit-academy-survey' element={<CrossFitAcademyServey />} />
          <Route path='/personal-training-survey' element={<PersonalTrainingServey />} />
          <Route path='/academy-pre-sign-up' element={<AcademyPreSignUp />} />
          <Route path='/studio-feedback-survey' element={<StudioFeedbackSurvey />} />
          <Route path='/just-gym-survey' element={<JustGymServey />} />
          <Route path='/just-gym-joining-survey' element={<JustGymJoiningServey />} />
          <Route path='/head-of-concept-survey' element={<HeadOfConceptServey />} />
          <Route path='/nutrition-landing-page' element={<NutritionLandingPage />} />
          <Route path='/crossfit-dublin/academy' element={<CrossFitLandingPage />} />          
          <Route path='/just-gym-page' element={<JustGymLandingPage />} />
          <Route path='/personal-training-consult' element={<PersonalTrainingLandingPage />} />
          <Route path='/hyrox-landing-page' element={<HyroxLandingPage />} />
          {/* <Route path='/hyrox-simulation-page' element={<HyroxSimLandingPage />} /> */}
          <Route path='/intro-offer-page' element={<IntroOfferLandingPage />} />
          {/* <Route path='/strength-and-conditioning-coach' element={<StrengthAndConditioningCoach />} /> */}
          {/* <Route path='/strength-and-conditioning-coach-application' element={<StrengthAndConditioningCoachForm />} /> */}
          <Route path='/unbroken-fuelled-by-optimum-nutrition' element={<UnbrokenFuelledByOptimumNutrition />} />
            <Route
              path="/corporate-wellness"
              element={<CorporateRouteGuard corporatePath=""><Corporate /></CorporateRouteGuard>}
            />
            <Route
              path='/corporate-fitness-classes'
              element={<CorporateRouteGuard corporatePath="/corporate-fitness-classes"><PrivateTeamBonding /></CorporateRouteGuard>}
            />
            <Route
              path='/corporate-gym-memberships'
              element={<CorporateRouteGuard corporatePath="/corporate-gym-memberships"><EmployeeStudioCredits /></CorporateRouteGuard>}
            />
            <Route
              path='/corporate-wellness-app'
              element={<CorporateRouteGuard corporatePath="/corporate-wellness-app"><PerpetuaTraining /></CorporateRouteGuard>}
            />
            <Route
              path='/corporate-wellness-events'
              element={<CorporateRouteGuard corporatePath="/corporate-wellness-events"><WellnessEvents /></CorporateRouteGuard>}
            />
            <Route
              path='/corporate-gym-management'
              element={<CorporateRouteGuard corporatePath="/corporate-gym-management"><ResidentialServices /></CorporateRouteGuard>}
            />
          </Routes>
        </CorporateSubdomainAccessGuard>
        <WhatsappIcon Icon='/images/whatsapp.svg' />
        <LocatonIntroOffer />
        <Footer />
        <CookeiConsentBanner />
      </>
    );
  }
}

export default App;


