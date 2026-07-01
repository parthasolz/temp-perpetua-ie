import React, { useEffect } from "react";
import InnerBanner from "../component/InnerBanner/InnerBanner";
import TeamFilter from "../component/TeamFilter/TabFilter";
import MetaTitle from "./MetaTitle";
import WOW from 'wowjs';

const TeamListing = (props) => {

  useEffect(() => {
    new WOW.WOW({
      live: true,
      offset: 0,
      mobile: true,
    }).init();
  }, [])

  return (
    <>
      <MetaTitle title='Team | Perpetua Fitness' />

      <TeamFilter />
    </>
  );
};

export default TeamListing;