import React from "react";
import { Box, Container, Link, ListItem, UnorderedList } from "@chakra-ui/react";
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import { Helmet } from 'react-helmet';
import MetaTitle from './MetaTitle';

const Faqs = () => {

    const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are your opening hours? ",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Here’s how our hours break down by location: <br/>WML
            •	Monday–Thursday:5:30am to 9pm
            •	Friday: 6am to 8pm
            •	Saturday & Sunday: 8am to 2pm
            LNX
            •	Monday–Friday: 6am to 12pm, then 4pm to 8pm
            •	Saturday & Sunday: 9am to 12pm
            So whether you're an early bird or prefer to train after work, there’s usually a window that works. Just keep in mind the split hours at LNX.`
        }
      },
      {
        "@type": "Question",
        "name": "WIs there anywhere secure to leave my bag while I work out?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Absolutely. Both our men’s and women’s changing rooms have lockers. They’re digital and super easy to use—you just set your own single-use code when you arrive, and your stuff stays safe while you train."
        }
      },
      {
        "@type": "Question",
        "name": "Do you have showers? I might need to go straight to work after.",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Yes, and they’re fully kitted out. Showers are available in both the men’s and women’s changing rooms, and we provide the essentials—shampoo, conditioner, body wash, plus hair dryers, straighteners, and even a few bonus extras to help you freshen up post-workout. You’re good to go, whether it’s straight to the office or out for the evening."
        }
      },
      {
        "@type": "Question",
        "name": "If I have a Studio Pack, can I also use the JustGYM area?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not quite—but here’s how it works. Studio Packs are designed just for classes in our studios, so they don’t include access to the JustGYM space. However, if you’re on a JustGYM+ membership, you’ll actually get 8 credits per month that can be used for studio classes. So if you’re looking for more flexibility between gym time and classes, JustGYM+ might be a better fit."
        }
      },

      {
        "@type": "Question",
        "name": "How long does a JustGYM membership last?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Great question. When you sign up, there’s an initial 3-month commitment. After that, it rolls into a simple month-to-month membership. No long-term contracts—just give us 30 days’ notice if you ever want to cancel. Super flexible."
        }
      },
      {
        "@type": "Question",
        "name": "What exactly do I get for my monthly JustGYM fee?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You get full access to the JustGYM space whenever Perpetua is open. But it’s more than just a gym pass—we also offer new JustGYM members a complimentary session with one of our trainers. They’ll help you build a training plan tailored to your goals, so you’re not walking in blind."
        }
      },
      {
        "@type": "Question",
        "name": "How do I sign up for a JustGYM membership?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Easy—just swing by the front desk and let us know you're interested. We’ll walk you through the sign-up process, show you around, and get you set up to start training."
        }
      },
      {
        "@type": "Question",
        "name": "How do I buy studio credits?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Super easy—you can grab credits directly through your account on perpetua.ie, or just use the Perpetua app (available on both Android and iOS). Once you’re logged in, it only takes a few taps to top up."
        }
      },
      {
        "@type": "Question",
        "name": "What can I actually use my studio credits for?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": ` Studio credits can be used to book into any of our RIDE or SWEAT studio classes—so you’ve got options depending on your vibe that day.
            Here’s what’s on the menu:
            RIDE Studio:
            •	RIDE45 / RIDE60
            •	RHYTHM RIDE (think music-led, lights-down energy)
            •	PERFORMANCE RIDE (metrics-focused, for the data lovers)
            SWEAT Studio:
            •	Tread & Shred (a powerful combo of running and floor-based strength work)
            So, whether you're craving a big cardio push or a full-body burn, you're covered.`
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide cycling shoes for RIDE classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer cycling cleats at all locations. They're optional, our bikes have hybrid pedals, so you can wear your regular runners if you prefer. However, we recommend using cleats for the best possible ride experience. Our bikes are SPD-compatible, so if you have your own SPD shoes, feel free to bring them along"
        }
      },
      {
        "@type": "Question",
        "name": "What’s your cancellation policy for studio classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We totally get that life happens. If you need to cancel, just do so at least 12 hours before your class—that’s what we call an early cancel, and your credit gets returned to your account.
          If you cancel within 12 hours or miss the class entirely, that’s a late cancel—your credit won’t be refunded. We do this to keep things fair and give others a chance to book in. So just be mindful and try to book with intention.
          And if you're running late? Unfortunately, once the class has started, we can’t let anyone in for safety reasons—so it’s always best to arrive a few minutes early.`
        }
      },
      {
        "@type": "Question",
        "name": "How do I check in for my class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Just pop by the front desk, say your name, and tell us what class you’re here for. That’s it—you’re checked in and ready to roll."
        }
      },

      {
        "@type": "Question",
        "name": "What happens if I’m late to class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We operate a closed-door policy, which means once the coach starts the class and the doors are closed, no late entries are allowed. It’s all about safety and giving everyone the best experience possible—your own included. If you do miss it, we won’t be able to refund the credit, so best to arrive a bit early and settle in`
        }
      },
      {
        "@type": "Question",
        "name": "When do my studio credits expire?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": ` Each credit pack comes with its own expiry window. Here’s the breakdown:
            •	1 credit: 30 days
            •	3 pack: 30 days
            •	5 pack: 45 days
            •	10 pack: 3 months
            •	15 pack: 6 months
            •	20 pack: 9 months
            •	30 pack: 12 months
            The clock starts ticking from the date of your first booking using that pack. For example, if you buy a 5-pack and book your first class for March 10th, your credits will expire 45 days from that date.
            Important: If you're using a promo credit pack, those activate from the date of purchase, not your first booking—so keep an eye on those timelines!`
        }
      },
    ]
  };

  const metaTitle = "Faqs| Perpetua Fitness"
  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>
      <MetaTitle title={metaTitle} content="" />
      <Box
        backgroundImage={{
          sm: `url(${process.env.REACT_APP_CDN_URL}images/landingpage1.webp)`,
          md: `url(${process.env.REACT_APP_CDN_URL}images/landingpage1.webp)`,
        }}
        backgroundColor="black"
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        height={{ sm: "40vh", md: "355px" }}
        backgroundSize="cover"
      >
        <Container
          maxW="container.2xl"
          backgroundColor="rgba(0,0,0,0.5)"
          p={{ sm: "0 20px", md: "0 70px", lg: "0 130px" }}
          justifyContent="center"
          display="flex"
          height="100%"
          alignItems="end"
        >
          <Box
            paddingBottom="30px"
            textTransform="uppercase"
            alignItems="center"
            display="flex"
            flexDirection="column"
            className="wow animate fadeInUp"
          >
            <Heading
              title="FAQs"
              color="#fff"
              lineHeight="1"
              padding="0px 0px 5px"
              variant="largheading"
              textAlign="center"
            />
          </Box>
        </Container>
      </Box>
      <Container
        maxW="container.xl"
        paddingTop={{ sm: "30px", md: "25px", lg: "55px" }}
      >
        <Box paddingBottom={{ sm: "30px", md: "25px", lg: "55px" }}>
          <Heading
            title="GENERAL TERMS"
            variant="large"
            lineHeight="0.9"
            padding="15px 0"
            textAlign="center"
          />
          <Text
            marginBottom="20px"
            title="This Site is owned and operated by CrossFit Ireland Ltd."
          />
          <Text
            marginBottom="20px"
            title="These terms and conditions include general terms and conditions for use of this site, terms and conditions relating to the services provided by CrossFit Ireland Ltd on the site and in our studio."
          />
          <Text title="Please read these terms and conditions carefully. Your use of the site, the purchase of any Products or Services on this site or in a studio will be subject to these terms and conditions. And you now hereby agree to our terms and conditions." />
        </Box>
        <Box paddingBottom={{ sm: "30px", md: "25px", lg: "55px" }}>
          <Box marginBottom="30px">
            <Heading
              title="FAQs"
              variant="large"
              lineHeight="0.9"
              padding="15px 0"
              textAlign="center"
              color="Red"
            />
            <Heading
              title="What are your opening hours?"
              variant="small"
            />
            <Text
              title="WML:"
            />
            <UnorderedList>
              <ListItem> <Text
              title="Monday–Thursday:5:30am to 9pm"
            /></ListItem>
              <ListItem> <Text
              title="Friday: 6am to 8pm"
            /></ListItem>
            <ListItem> <Text
              title="Saturday & Sunday: 8am to 2pm"
            /></ListItem>
            </UnorderedList>

            <Text
              title="LNX:"
            />
            <UnorderedList>
              <ListItem> <Text
              title="Monday–Friday: 6am to 12pm, then 4pm to 8pm"
            /></ListItem>
              <ListItem> <Text
              title="Saturday & Sunday: 9am to 12pm"
            /></ListItem>
            </UnorderedList>
            <Text title="So whether you're an early bird or prefer to train after work, there’s usually a window that works. Just keep in mind the split hours at LNX." padding='10px 0 0' />
          </Box>
          <Box marginBottom="30px">
            <Heading
              title="Is there anywhere secure to leave my bag while I work out?"
              variant="small"
            />
            <Text title="Absolutely. Both our men’s and women’s changing rooms have lockers. They’re digital and super easy to use—you just set your own single-use code when you arrive, and your stuff stays safe while you train." />
            <Text title="** I would add here that we are not liable for anything left in the changing rooms." padding='10px 0 0' />
          </Box>
          <Box>
            <Heading title="Do you have showers? I might need to go straight to work after." variant="small" />
            <Text
              title="Yes, and they’re fully kitted out. Showers are available in both the men’s and women’s changing rooms, and we provide the essentials—shampoo, conditioner, body wash, plus hair dryers, straighteners, and even a few bonus extras to help you freshen up post-workout. You’re good to go, whether it’s straight to the office or out for the evening."
            />
          </Box>
        </Box>
        <Box paddingBottom={{ sm: "30px", md: "25px", lg: "55px" }}>
          <Box marginBottom="30px">
            <Heading
              title="CROSSFIT"
              variant="large"
              lineHeight="0.9"
              padding="15px 0"
              textAlign="center"
              color="Red"
            />
            <Text
              textAlign="center"
              title={
                <Box>
                  For all CrossFit enquiries, please contact us at{" "}
                  <Link
                    href="mailto:crossfit@perpetua.ie"
                    textDecoration="underline"
                  >
                    crossfit@perpetua.ie!
                  </Link>
                </Box>
              }
            ></Text>
          </Box>
        </Box>
        <Box paddingBottom={{ sm: "30px", md: "25px", lg: "55px" }}>
          <Box marginBottom="30px">
            <Heading
              title="JustGYM"
              variant="large"
              lineHeight="0.9"
              padding="15px 0"
              textAlign="center"
              color="Red"
            />
          <Box marginBottom='30px'>
            <Heading title="If I have a Studio Pack, can I also use the JustGYM area?" variant="small" />
            <Text
              title="Not quite—but here’s how it works. Studio Packs are designed just for classes in our studios, so they don’t include access to the JustGYM space. However, if you’re on a JustGYM+ membership, you’ll actually get 8 credits per month that can be used for studio classes. So if you’re looking for more flexibility between gym time and classes, JustGYM+ might be a better fit."
            />
          </Box>
          <Box marginBottom='30px'>
            <Heading title="How long does a JustGYM membership last?" variant="small" />
            <Text
              title="Great question. When you sign up, there’s an initial 3-month commitment. After that, it rolls into a simple month-to-month membership. No long-term contracts—just give us 30 days’ notice if you ever want to cancel. Super flexible."
            />
          </Box>
          <Box marginBottom='30px'>
            <Heading title="What exactly do I get for my monthly JustGYM fee?" variant="small" />
            <Text
              title=" You get full access to the JustGYM space whenever Perpetua is open. But it’s more than just a gym pass—we also offer new JustGYM members a complimentary session with one of our trainers. They’ll help you build a training plan tailored to your goals, so you’re not walking in blind."
            />
          </Box>
          <Box marginBottom='30px'>
            <Heading title="How do I sign up for a JustGYM membership?" variant="small" />
            <Text
              title="Easy—just swing by the front desk and let us know you're interested. We’ll walk you through the sign-up process, show you around, and get you set up to start training."
            />
          </Box>
          </Box>
        </Box>
        <Box paddingBottom={{ sm: "30px", md: "25px", lg: "55px" }}>
          <Box marginBottom="30px">
            <Heading
              title="STUDIO CLASSES"
              variant="large"
              lineHeight="0.9"
              padding="15px 0"
              textAlign="center"
              color="Red"
            />
            <Box marginBottom="30px">
              <Heading
                title="How do I buy studio credits?"
                variant="small"
              />
              <Text title=" Super easy—you can grab credits directly through your account on perpetua.ie, or just use the Perpetua app (available on both Android and iOS). Once you’re logged in, it only takes a few taps to top up." />
            </Box>
            <Box marginBottom="30px">
              <Heading
                title="What can I actually use my studio credits for?"
                variant="small"
              />
              <Text
                marginBottom="10px"
                title="Studio credits can be used to book into any of our RIDE or SWEAT studio classes—so you’ve got options depending on your vibe that day."
              />
              <Text title='Here’s what’s on the menu:' padding='0 0 10px' />
              <Box>
                <Heading title='RIDE Studio' variant='extrasmall' />
                <UnorderedList>
                  <ListItem>
                    <Text title='RIDE45 / RIDE60' />
                  </ListItem>
                   <ListItem>
                    <Text title='RHYTHM RIDE (think music-led, lights-down energy)' />
                  </ListItem>
                   <ListItem>
                    <Text title='PERFORMANCE RIDE (metrics-focused, for the data lovers)' />
                  </ListItem>
                </UnorderedList>
              </Box>
              <Box paddingTop='10px'>
                <Heading title='SWEAT Studio' variant='extrasmall' />
                <UnorderedList>
                  <ListItem>
                    <Text title='Tread & Shred (a powerful combo of running and floor-based strength work)' />
                  </ListItem>
                </UnorderedList>
              </Box>
              <Text title="So, whether you're craving a big cardio push or a full-body burn, you're covered" />
            </Box>
            <Box marginBottom="30px">
              <Heading
                title="Do you provide cycling shoes for RIDE classes?"
                variant="small"
              />
              <Text title="Yes, we offer cycling cleats at all locations. They're optional, our bikes have hybrid pedals, so you can wear your regular runners if you prefer. However, we recommend using cleats for the best possible ride experience. Our bikes are SPD-compatible, so if you have your own SPD shoes, feel free to bring them along" />
            </Box>
            <Box marginBottom="30px">
              <Heading
                title="What’s your cancellation policy for studio classes?"
                variant="small"
              />
              <Text
                marginBottom="10px"
                title="We totally get that life happens. If you need to cancel, just do so at least 12 hours before your class—that’s what we call an early cancel, and your credit gets returned to your account."
              />
              <Text title="If you cancel within 12 hours or miss the class entirely, that’s a late cancel—your credit won’t be refunded. We do this to keep things fair and give others a chance to book in. So just be mindful and try to book with intention." />

              <Text title="And if you're running late? Unfortunately, once the class has started, we can’t let anyone in for safety reasons—so it’s always best to arrive a few minutes early." padding='10px 0 0' />
            </Box>
            <Box marginBottom="30px">
              <Heading
                title="How do I check in for my class?"
                variant="small"
              />
              <Text
                marginBottom="10px"
                title="Just pop by the front desk, say your name, and tell us what class you’re here for. That’s it—you’re checked in and ready to roll."
              />
            </Box>
            <Box marginBottom="30px">
              <Heading
                title="What happens if I’m late to class?"
                variant="small"
              />
              <Text
                marginBottom="10px"
                title=" We operate a closed-door policy, which means once the coach starts the class and the doors are closed, no late entries are allowed. It’s all about safety and giving everyone the best experience possible—your own included. If you do miss it, we won’t be able to refund the credit, so best to arrive a bit early and settle in."
              />
            </Box>
            <Box marginBottom="30px">
              <Heading
                title="When do my studio credits expire?"
                variant="small"
              />
              <Text
                marginBottom="10px"
                title={
                  <Box>
                    Each credit pack comes with its own expiry window.
                    <br />
                    1 credit – 30 days
                    <br />
                    3 pack – 30 days
                    <br />
                    5 pack – 45 days
                    <br />
                    10 pack – 3 months
                    <br />
                    15 pack – 6 months
                    <br />
                    20 pack – 9 months
                    <br />
                    30 pack – 12 months
                  </Box>
                }
              />
              <Text
                marginBottom="10px"
                title="The clock starts ticking from the date of your first booking using that pack. For example, if you buy a 5-pack and book your first class for March 10th, your credits will expire 45 days from that date."
              />
              <Heading
                title="Important: If you're using a promo credit pack, those activate from the date of purchase, not your first booking—so keep an eye on those timelines!"
                variant="smallheading"
                color="Red"
              />
            </Box>
          </Box>
        </Box>
        <Box paddingBottom={{ sm: "30px", md: "25px", lg: "55px" }}>
          <Box marginBottom="30px">
            <Heading
              title="STUDIO MEMBERSHIP T&C"
              variant="large"
              lineHeight="0.9"
              padding="15px 0"
              textAlign="center"
              color="Red"
            />
            <Text
              marginBottom="20px"
              title="We offer flexible monthly memberships that can be used in our studios: STUDIO8 (8 credits/month), STUDIO12 (12 credits/month), STUDIO16 (16 credits/month)."
            />
            <Text
              marginBottom="20px"
              title="Studio members may avail of special pricing on additional credits, should they wish to purchase them. Pricing is as follows:"
            />
            <Text
              marginBottom="20px"
              title="STUDIO8: purchase additional credits for €21"
            />
            <Text
              marginBottom="20px"
              title="STUDIO12: purchase additional credits for €19"
            />
            <Text
              marginBottom="20px"
              title="STUDIO16: purchase additional credits for €17"
            />
            <Text
              marginBottom="20px"
              title="These single credits have a one-month expiry. Single credits cannot be frozen, transferred, or shared."
            />
            <Text
              marginBottom="20px"
              title="Studio memberships operate on a contract basis. The agreement runs for a minimum of 3 months from the start date. It will automatically be renewed for subsequent months, unless cancelled with 30-days notice by the client."
            />
            <Text
              marginBottom="20px"
              title="All studio members will receive membership status and the benefits therein. When this agreement is terminated, membership status and all member benefits end."
            />
            <Text marginBottom="20px" title="Terms and Conditions:" />
            <Text
              marginBottom="20px"
              title={
                <Box>
                  -Credits can not be frozen or extended
                  <br />
                  -Unused credits cannot be carried over to following month
                  <br />
                  -Credits are valid at all studios
                  <br />
                  -Membership applies to studio classes only
                  <br />
                  -Membership blocks, status or benefits can not be shared
                  <br />
                  -Memberships can not be refunded
                </Box>
              }
            />
            <Text title="-Payment will be taken every 30 days from the initial purchase date via credit card on client’s account" />
          </Box>
        </Box>
        <Box paddingBottom={{ sm: "30px", md: "25px", lg: "55px" }}>
          <Box marginBottom="30px">
            <Heading
              title="LIABILITY STATEMENT"
              variant="large"
              lineHeight="0.9"
              padding="15px 0"
              textAlign="center"
              color="Red"
            />
            <Text
              marginBottom="20px"
              title="In consideration of CrossFit Ireland Ltd allowing you to participate, you acknowledge, understand and are aware that:"
            />
            <Text
              marginBottom="20px"
              title="You have voluntarily chosen to participate in training activities provided by CrossFit Ireland Ltd. You understand that the training may involve weightlifting, gymnastic movements, strenuous bodyweight exercises and other high exertion activities, and that you are not obligated to perform nor participate in any activity that you do not wish to do, and that it is your right to refuse such participation at any time during your training sessions."
            />
            <Text
              marginBottom="20px"
              title="Use of picture(s)/film/likeness: You agree to allow CrossFit Ireland Ltd, its agents, officers, principals, employees and volunteers to use picture(s) film and/or likeness of me for advertising purposes. In the event you choose not to allow the use of the same for said purpose, you agree that you must inform CrossFit Ireland Ltd, of this in writing."
            />
            <Text
              marginBottom="20px"
              title="If you are a visitor dropping into a CrossFit class , you confirm you have 6 months CrossFit experience. If the coach deems you are unable to train due to lack of experience you are not entitled to a refund. If you do not turn up on the day you are not eligible for a refund."
            />
            <Text
              marginBottom="20px"
              title="It is also vital that you supply us with correct information about yourself. We cannot be liable for any incorrect information supplied by you to us. We try to make sure that all information contained on this site (and provided by us to you as part of any Services or Products) is correct, but, subject to the paragraph below, we do not accept any liability for any error or omission and exclude all liability for any action you (your legal representatives, heirs) may take or loss or injury you may suffer (direct or indirect including loss of pay, profit, opportunity or time, pain and suffering, any indirect, consequential or special loss, however arising) as a result of relying on any information on this site or provided through any Service supplied by us to you."
            />

            <Heading
              title="Don’t see your question?"
              variant="medium"
              lineHeight="0.9"
              padding="15px 0"
              textAlign="center"
            />
            <Text
              textAlign="center"
              title={
                <Box>
                  Contact us at{" "}
                  <Link
                    href="mailto:hello@perpetua.ie"
                    textDecoration="underline"
                    fontWeight="bold"
                  >
                    hello@perpetua.ie
                  </Link>
                </Box>
              }
            ></Text>
          </Box>
        </Box>
      </Container>
    </>
  );
};

export default Faqs;
