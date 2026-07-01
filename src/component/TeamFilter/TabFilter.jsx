import React, { useState, useEffect } from "react";
import axios from "axios";
import * as Style from "./TeamFilter.style";
import TabItem from "./TabItem";
import TabMenu from "./TabMenu";
import { useParams } from 'react-router-dom';
import InnerBanner from "../InnerBanner/InnerBanner";

function slugifyTeamType(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s/-]+/g, '')
    .replace(/[\s/]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const TeamFilter = (props) => {
  const [items, setItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [TabMenus, setTabMenus] = useState([]);

  const [showItemName, setShowItemName] = useState("All Classes");
  const [tabIndex, setTabIndex] = useState(0);

  var initialTabIndex = 0;
  const { type } = useParams();


  // category fetch
  useEffect(() => {
    // category fetch
    axios({
      method: "get",
      url: process.env.REACT_APP_ADMIN_API_BASE_URL + "/coaches/categories",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })
      .then((response) => {
        const allTabMenu = [
          "All",
          ...new Set(response.data.categories.map((curElem) => curElem.title)),
        ];
        setTabMenus(allTabMenu);
      })
      .catch((error) => {
        console.log(error);
      });
    // category fetch end

    // coaches fetch
    axios({
      method: "get",
      url: process.env.REACT_APP_ADMIN_API_BASE_URL + "/coaches/all",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })
      .then((response) => {
        var rawItems = response.data.data.data;
        console.log(rawItems);
        setItems(rawItems);
        setAllItems(rawItems);
      })
      .catch((error) => {
        console.log(error);
      });
    // coaches fetch end
  }, []);

  useEffect(() => {
    let initialTabIndex = TabMenus.findIndex(
      (item) => slugifyTeamType(item) === type
    );

    if (initialTabIndex !== -1) {

      if (initialTabIndex === 0) {
        setTabIndex(initialTabIndex)
        setShowItemName(TabMenus[initialTabIndex]);
        setItems(allItems);
      }
      else {
        setTabIndex(initialTabIndex)
        setShowItemName(TabMenus[initialTabIndex]);
        var categItem = TabMenus[initialTabIndex];
        const upadtedItems = allItems.filter((curElem) => {
          if (curElem.category_title.indexOf(categItem) !== -1) {
            return curElem;
          }
        });
        setItems(upadtedItems);
      }


    } else {
      setTabIndex(0)
    }

  }, [TabMenus, allItems])

  const filterItem = (categItem, index) => {
    console.log(categItem);
    setShowItemName(categItem);
    setTabIndex(index);
    if (categItem === "All") {
      setItems(allItems);
    } else {
      const upadtedItems = allItems.filter((curElem) => {
        if (curElem.category_title.indexOf(categItem) !== -1) {
          return curElem;
        }
      });

      setItems(upadtedItems);
    }
    return;
  };

  switch (showItemName) {
    case 'RHYTHM RIDE':
      var smImage = `url(${process.env.REACT_APP_CDN_URL}images/teamRhyamRideMob.webp)`;
      var mdImage = `url(${process.env.REACT_APP_CDN_URL}images/teamRhyamRide.webp)`;
      break;
    case 'CROSSFIT':
      var smImage = `url(${process.env.REACT_APP_CDN_URL}images/team_crosfit_mob.webp)`;
      var mdImage = `url(${process.env.REACT_APP_CDN_URL}images/team_crosfit.webp)`;
      break;

    default:
      var smImage = `url(${process.env.REACT_APP_CDN_URL}images/Rumble-banner-m.webp)`;
      var mdImage = `url(${process.env.REACT_APP_CDN_URL}images/Rumble-banner.webp)`;
  };

  return (
    <>
      <InnerBanner
        backgroundColor='black'
        backgroundImage={{ sm: smImage, md: mdImage }}
        subtitle={false}
        title='OUR TEAM '
        subtextpara='PROFESSIONAL COACHES WITH YEARS OF EXPERIENCE'
        issubtextpara={true}
        isButton={false}
        issubtitleRight={false}
        width={{ base: '100%', sm: "100%", md: '50%' }}
        height={{ sm: '300px', md: '450px', lg: '500px', xl: '767px' }}
        class='teamBanner'
      />
      <Style.FilterWrapper>
        <TabMenu
          filterItem={filterItem}
          TabMenus={TabMenus}
          TabName={showItemName}
          tabIndex={tabIndex}
        />
        <TabItem items={items} TabName={showItemName} />
      </Style.FilterWrapper>
    </>
  );
};

export default TeamFilter;
