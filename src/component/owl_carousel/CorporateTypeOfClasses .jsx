import React, { useState, useEffect, useRef, useMemo, useCallback, lazy, Suspense } from 'react';
import {
    Box,
    Image,
    Accordion,
    AccordionItem,
    AccordionButton,
    Flex,
    AccordionPanel,
    Link,
    ModalOverlay,
    Modal,
    ModalContent,
    ModalBody,
    ModalCloseButton
} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import LazyLoad from 'react-lazy-load';
import VideoCard from '../VideoCard/VideoCard';
import Button from '../Button/CustomeButton';
import { MinusIcon, AddIcon } from '@chakra-ui/icons';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "./OwlCarousel.css";

const OwlCarousel = lazy(() => import('react-owl-carousel'));

// Create a separate memoized carousel component to prevent re-renders
const MemoizedCarousel = React.memo(({ classbox, onVideoClick }) => {
    const carouselRef = useRef(null);
    
    return (
        <Suspense fallback={<Box textAlign="center" padding="20px">Loading carousel...</Box>}>
            <OwlCarousel
                className='owl-carousel'
                ref={carouselRef}
                items={3}
                nav
                dots={false}
                autoplay={false}
                loop={false}
                rewind={true}
                margin={10}
                mouseDrag={true}
                touchDrag={true}
                pullDrag={true}
                freeDrag={false}
                responsive={{
                    0: { items: 1 },
                    480: { items: 2 },
                    1000: { items: 3 },
                }}
            >
                {classbox.map((items, index) => (
                    <Box key={`class-${index}-${items.heading}`}>
                        <Image
                            src={items.image}
                            alt={`${items.heading} class preview`}
                            height='420px'
                            objectFit='cover'
                            mb='25px'
                            width='100%'
                            loading="lazy"
                        />
                        <Heading title={items.heading} variant='small' padding='0 0 20px' />

                        <Accordion allowToggle>
                            <AccordionItem>
                                {({ isExpanded }) => (
                                    <>
                                        <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                                            <Box flex='1' textAlign='left' paddingRight="10px">
                                                <Heading title='more info' variant='smallheading' />
                                            </Box>
                                            <Flex>
                                                {isExpanded ? (
                                                    <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                                                ) : (
                                                    <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                                                )}
                                            </Flex>
                                        </AccordionButton>
                                        <AccordionPanel pb={4} p='0'>
                                            <Text title={items.description} padding='0 0 20px' />
                                        </AccordionPanel>
                                    </>
                                )}
                            </AccordionItem>
                        </Accordion>

                        <Button
                            title='Watch Video'
                            color="#000"
                            margin='15px 0 30px'
                            className='teamListingBtn'
                            aria-label={`Watch ${items.heading} video`}
                            onClick={() => onVideoClick(items.heading)}
                        />
                    </Box>
                ))}
            </OwlCarousel>
        </Suspense>
    );
});

const CorporateTypeOfClasses = () => {
    const [activeModal, setActiveModal] = useState(null);

    // Use useMemo to prevent classbox recreation on every render
    const classbox = useMemo(() => [
        {
            "image": `/images/corporate_T&S.webp`,
            "heading": "Tread & Shred",
            "description": <Box>
                Our signature <b>Tread & Shred</b> class is a uniquely motivating group wellness experience designed to bring teams together. Suitable for every fitness level—from first-time participants to seasoned athletes—it blends energising treadmill intervals with floor-based strength work to support whole-body health. <br /><br />
                More than just a workout, Tread & Shred boosts mood, reduces stress, and strengthens team connection. Colleagues encourage each other, share achievements, and leave feeling recharged, confident, and united. <br /><br />
                It’s an engaging, endorphin-filled session that helps your people feel stronger, think clearer, and return to work with renewed energy and focus — while building a healthy, positive team culture.
            </Box>,
            "videoModal": "https://www.youtube.com/embed/b8PWlDPQo0U",
        },
        {
            "image": `/images/corporate_rr.webp`,
            "heading": "Rhythm Ride",
            "description": <Box>
                Our <b>Rhythm Ride</b> class is an uplifting, music-driven cycling experience designed to energise teams and boost collective wellbeing. Open to all fitness levels, this immersive session blends rhythm-based cycling with choreographed movements that promote coordination, flow, and a powerful mind-body connection. <br /><br />
                With motivating playlists and an inspiring atmosphere, participants move in sync to the beat, building confidence, releasing stress, and experiencing the shared buzz of working together toward a common goal.<br /><br />
                It’s more than a ride — it’s a feel-good, rhythm-powered reset that leaves your team motivated, connected, and ready to bring that positive energy back into the workplace.
            </Box>,
            "videoModal": "https://www.youtube.com/embed/Q5v9N-zZckU",
        },
        {
            "image": `/images/corporate_ride45.webp`,
            "heading": "Ride 45/Performance",
            "description": <Box>
                Our <b>RIDE45</b> class is an inclusive, performance-driven indoor cycling experience designed for every fitness level. You set your own gears and pace, giving each participant full control over intensity and ensuring a safe, empowering workout for beginners and seasoned riders alike. <br /><br />
                RIDE45 blends steady endurance work with energising intervals, supported by optional performance tracking through the Keiser Group app. Participants can monitor distance, compete in friendly team challenges, and celebrate shared milestones — ideal for those who love data, motivation, or a healthy dose of competition. Prefer to ride distraction-free? You can opt out of the screen entirely and simply enjoy the ride.<br /><br />
                With straightforward riding positions and a focus on rhythm, pace, and team energy, this session boosts cardiovascular fitness, focus, and mental clarity. Teams leave feeling accomplished, energised, and more connected — ready to bring that resilience and momentum back into the workplace.
            </Box>,
            "videoModal": "https://www.youtube.com/embed/MBO0SKgydyU",
        },
        {
            "image": `/images/corporate_hyrox.webp`,
            "heading": "HYROX",
            "description": <Box>
                Our <b>HYROX</b> class delivers a strength-and-endurance training experience that is completely beginner-friendly and ideal for building team confidence and capability. Expert coaches guide participants through each movement, offering personalised modifications and support to ensure everyone feels safe, empowered, and successful — no matter their starting point. <br /><br />
                This functional training format allows each individual to work at their own pace, while still sharing the energy, motivation, and camaraderie of a group challenge. HYROX builds strength, stamina, and resilience — helping teams develop both physical and mental grit in a supportive, uplifting environment.<br /><br />
                Participants leave feeling accomplished, confident, and connected, ready to take that sense of progress and teamwork back into their day.
            </Box>,
            "videoModal": "https://www.youtube.com/embed/IOu_ndmzDKE",
        },
        {
            "image": `/images/corporate_rumble.webp`,
            "heading": "Rumble Boxing",
            "description": <Box>
                Our <b>Rumble Boxing</b> class delivers a high-energy, skill-building workout designed to boost confidence, strength, and cardiovascular fitness — all while having fun. Suitable for all experience levels, participants alternate between boxing on our aqua bags and treadmill intervals for a dynamic, full-body session. <br /><br />
                Guided coaching helps everyone learn proper boxing technique, relieve stress in a healthy way, and build strength and endurance at their own pace. The shared rhythm of striking and movement creates an electric team atmosphere — encouraging connection, focus, and motivation.<br /><br />
                Rumble Boxing leaves your team energised, empowered, and mentally reset — returning to work with sharper focus, lifted spirits, and a renewed sense of camaraderie.
            </Box>,
            "videoModal": "https://www.youtube.com/embed/u8r2Ez49MuI",
        },
    ], []);

    const handleOpenModal = useCallback((heading) => {
        // Find the correct index based on heading instead of relying on slide index
        const actualIndex = classbox.findIndex(item => item.heading === heading);
        if (actualIndex !== -1) {
            setActiveModal(actualIndex);
        }
    }, [classbox]);

    const handleCloseModal = useCallback(() => {
        setActiveModal(null);
    }, []);

    return (
        <>
            <Box className='type_of_classes_corportae'>
                <Box className='sl_container corporate_carousel'>
                    <MemoizedCarousel 
                        classbox={classbox} 
                        onVideoClick={handleOpenModal} 
                    />
                </Box>
            </Box>

            {/* Modal completely outside carousel container to prevent re-rendering */}
            {activeModal !== null && (
                <Modal isOpen={true} onClose={handleCloseModal} size={{ sm: 'sm', md: '3xl' }} isCentered>
                    <ModalOverlay />
                    <ModalContent marginTop='100px'>
                        <ModalCloseButton aria-label="Close video modal" />
                        <ModalBody>
                            <LazyLoad offset={300}>
                                <VideoCard
                                    src={classbox[activeModal].videoModal}
                                    width={{ sm: '100%', md: '700px' }}
                                    margin={{ sm: '30px 3px', md: '30px 9px' }}
                                    maxHeight='540px'
                                />
                            </LazyLoad>
                        </ModalBody>
                    </ModalContent>
                </Modal>
            )}
        </>
    );
};

export default CorporateTypeOfClasses;
