import React from "react";
import { RenderAfterNavermapsLoaded, NaverMap, Marker } from "react-naver-maps";

export const NaverAPIMap = (props) => {

	const navermaps = window.naver.maps;

  return (
		<NaverMap 
      id={"map"}
      style={{
        width: '100%',
        height: '375px',
      }}
      defaultCenter={new navermaps.LatLng(37.475426, 126.961626)}
      defaultZoom={17}
    >
      <Marker 
        position={new navermaps.LatLng(37.475426, 126.961626)}
				
      />
    </NaverMap>    
  );
};

<RenderAfterNavermapsLoaded
  clientId={"ty08pkwidx"}
>
  <NaverAPIMap />
</RenderAfterNavermapsLoaded>

export default NaverAPIMap;