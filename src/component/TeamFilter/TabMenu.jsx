import React, { useState, useEffect } from "react";
import * as Style from "./TeamFilter.style";
import { FaAngleDown } from "react-icons/fa";
import { Box, Button } from "@chakra-ui/react";
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import Heading from "../Heading/Heading";
import "./team.css";

function slugifyTeamType(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s/-]+/g, '')
    .replace(/[\s/]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const TabMenu = ({ filterItem, TabMenus, TabName, tabIndex }) => {
  const [priceTab, setPriceTab] = useState(false);
  const navigate = useNavigate();   
  

  const handelTabItem = () => {
    setPriceTab(!priceTab);
  };

  const handleTabItem = (curElem, index) => {
    filterItem(curElem, index);
    setPriceTab(false);    
    var slug = `/team-` + slugifyTeamType(curElem);
    navigate(slug);
  };

  return (
    <Style.WraperBox position="relative">
      <Style.SmallWraper>
        <Button
          onClick={handelTabItem}
          display="flex"
          width="100%"
          alignItems="center"
          justifyContent="space-between"
          className="-team-small-dropdown-button"
        >
          <Heading as="span" title={TabName} />
          <FaAngleDown />
        </Button>
      </Style.SmallWraper>

      {priceTab ? (
        <Style.ButtonWrapper className="teamList ptListALL">
          {TabMenus.map((curElem, index) => {
            return (
              <Style.FilterButon
                key={index}
                onClick={() => handleTabItem(curElem, index)}
                className={`tabBtn ${index === tabIndex ? "activeTab" : ""}`}
              >
                {curElem}
              </Style.FilterButon>
            );
          })}
        </Style.ButtonWrapper>
      ) : null}
    </Style.WraperBox>
  );
};

export default TabMenu;
