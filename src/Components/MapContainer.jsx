import { MAP_TOKEN } from "../utils/constants";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useState } from "react";
import Map, { Marker } from "react-map-gl/mapbox";

function MapContainer(props) {
  const [viewPort, setViewPort] = useState({
    longitude: props.longitude,
    latitude: props.latitude,
    zoom: 10,
  });

  useEffect(() => {
    const tmp = { ...viewPort };
    ((tmp.latitude = props.latitude),
      (tmp.longitude = props.longitude),
      (tmp.zoom = 15),
      setViewPort(tmp));
  }, [props]);

  return (
    <>
      <Map
        mapboxAccessToken={MAP_TOKEN}
        mapStyle="mapbox://styles/mapbox/streets-v9"
        {...viewPort}
        style={{ width: "100%", height: "400px" }}
        onMove={(evt) => setViewPort(evt.viewState)}
      >
        <Marker
          longitude={props.longitude}
          latitude={props.latitude}
          anchor="bottom"
        ></Marker>
      </Map>
    </>
  );
}

export default MapContainer;
