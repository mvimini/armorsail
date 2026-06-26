const state = {
  heading: null,
  courseOverGround: null,
  position: null,
  track: [],
  windFrom: 0,
  buoys: [null, null],
  nextBuoySlot: 0,
  targetBuoyIndex: 0,
  buoyPlacementLocked: false,
  tackAngle: 45,
  map: null,
  boatMarker: null,
  windMarker: null,
  buoyMarkers: [null, null],
  trackLine: null,
  guideLine: null,
  watchId: null,
  previewMap: null,
  previewLine: null,
  mapLockedNorth: true,
  statusMode: "wind",
  statusMessage: "GPS in attesa",
  windStatusText: "Vento meteo -- kn",
  currentSailingMode: "---",
  isRecording: false,
  recordedTrack: [],
  savedTracks: [],
  speedKnots: null,
  startTimerSeconds: 300,
  startTimerDefaultSeconds: 300,
  startTimerInterval: null,
  raceTimerStartedAt: null,
  raceTimerElapsedMs: 0,
  raceTimerInterval: null,
  raceLaps: []
};

const fallbackPosition = {
  lat: 43.860435,
  lon: 12.999125
};

const fallbackBuoy = {
  lat: 43.862536,
  lon: 13.004595
};

const tracksStorageKey = "armorSailTracks";

const el = {
  mainMenu: document.querySelector("#mainMenu"),
  raceMenuBtn: document.querySelector("#raceMenuBtn"),
  weatherMenuBtn: document.querySelector("#weatherMenuBtn"),
  compassMenuBtn: document.querySelector("#compassMenuBtn"),
  vmgMenuBtn: document.querySelector("#vmgMenuBtn"),
  laylineMenuBtn: document.querySelector("#laylineMenuBtn"),
  startTimerMenuBtn: document.querySelector("#startTimerMenuBtn"),
  raceTimerMenuBtn: document.querySelector("#raceTimerMenuBtn"),
  gpsMenuBtn: document.querySelector("#gpsMenuBtn"),
  savedMenuBtn: document.querySelector("#savedMenuBtn"),
  infoMenuBtn: document.querySelector("#infoMenuBtn"),
  exitMenuBtn: document.querySelector("#exitMenuBtn"),
  savedPage: document.querySelector("#savedPage"),
  infoPage: document.querySelector("#infoPage"),
  compassPage: document.querySelector("#compassPage"),
  gpsPage: document.querySelector("#gpsPage"),
  windPage: document.querySelector("#windPage"),
  vmgPage: document.querySelector("#vmgPage"),
  laylinePage: document.querySelector("#laylinePage"),
  startTimerPage: document.querySelector("#startTimerPage"),
  raceTimerPage: document.querySelector("#raceTimerPage"),
  compassBackBtn: document.querySelector("#compassBackBtn"),
  gpsBackBtn: document.querySelector("#gpsBackBtn"),
  windBackBtn: document.querySelector("#windBackBtn"),
  vmgBackBtn: document.querySelector("#vmgBackBtn"),
  laylineBackBtn: document.querySelector("#laylineBackBtn"),
  startTimerBackBtn: document.querySelector("#startTimerBackBtn"),
  raceTimerBackBtn: document.querySelector("#raceTimerBackBtn"),
  compassOnlyReadout: document.querySelector("#compassOnlyReadout"),
  compassCardinalReadout: document.querySelector("#compassCardinalReadout"),
  compassNeedleLarge: document.querySelector("#compassNeedleLarge"),
  gpsLatReadout: document.querySelector("#gpsLatReadout"),
  gpsLonReadout: document.querySelector("#gpsLonReadout"),
  windDirectionDegReadout: document.querySelector("#windDirectionDegReadout"),
  windDirectionCardinalReadout: document.querySelector("#windDirectionCardinalReadout"),
  windDirectionSourceReadout: document.querySelector("#windDirectionSourceReadout"),
  vmgValueReadout: document.querySelector("#vmgValueReadout"),
  vmgSpeedReadout: document.querySelector("#vmgSpeedReadout"),
  vmgCourseReadout: document.querySelector("#vmgCourseReadout"),
  vmgTargetReadout: document.querySelector("#vmgTargetReadout"),
  vmgWindReadout: document.querySelector("#vmgWindReadout"),
  vmgNoteReadout: document.querySelector("#vmgNoteReadout"),
  laylineAdviceReadout: document.querySelector("#laylineAdviceReadout"),
  laylineStarboardReadout: document.querySelector("#laylineStarboardReadout"),
  laylinePortReadout: document.querySelector("#laylinePortReadout"),
  laylineBuoyReadout: document.querySelector("#laylineBuoyReadout"),
  laylineTackReadout: document.querySelector("#laylineTackReadout"),
  laylineReasonReadout: document.querySelector("#laylineReasonReadout"),
  startTimerReadout: document.querySelector("#startTimerReadout"),
  startMinusBtn: document.querySelector("#startMinusBtn"),
  startPlusBtn: document.querySelector("#startPlusBtn"),
  startToggleBtn: document.querySelector("#startToggleBtn"),
  startResetBtn: document.querySelector("#startResetBtn"),
  raceTimerReadout: document.querySelector("#raceTimerReadout"),
  raceToggleBtn: document.querySelector("#raceToggleBtn"),
  raceLapBtn: document.querySelector("#raceLapBtn"),
  raceResetBtn: document.querySelector("#raceResetBtn"),
  lapsList: document.querySelector("#lapsList"),
  trackPreviewPage: document.querySelector("#trackPreviewPage"),
  trackPreviewTitle: document.querySelector("#trackPreviewTitle"),
  trackPreviewMap: document.querySelector("#trackPreviewMap"),
  trackPreviewCloseBtn: document.querySelector("#trackPreviewCloseBtn"),
  trackPreviewSummary: document.querySelector("#trackPreviewSummary"),
  trackPreviewTime: document.querySelector("#trackPreviewTime"),
  trackPreviewDistance: document.querySelector("#trackPreviewDistance"),
  trackPreviewAvgSpeed: document.querySelector("#trackPreviewAvgSpeed"),
  savedBackBtn: document.querySelector("#savedBackBtn"),
  infoBackBtn: document.querySelector("#infoBackBtn"),
  tracksList: document.querySelector("#tracksList"),
  gpsStatus: document.querySelector("#gpsStatus"),
  distanceScale: document.querySelector("#distanceScale"),
  distanceScaleLabel: document.querySelector("#distanceScaleLabel"),
  headingReadout: document.querySelector("#headingReadout"),
  windReadout: document.querySelector("#windReadout"),
  buoyReadout: document.querySelector("#buoyReadout"),
  cardinalReadout: document.querySelector("#cardinalReadout"),
  bigHeading: document.querySelector("#bigHeading"),
  windSlider: document.querySelector("#windSlider"),
  windOutput: document.querySelector("#windOutput"),
  tackSlider: document.querySelector("#tackSlider"),
  tackOutput: document.querySelector("#tackOutput"),
  windArrow: document.querySelector("#windArrow"),
  boatArrow: document.querySelector("#boatArrow"),
  buoyArrow: document.querySelector("#buoyArrow"),
  portTack: document.querySelector("#portTack"),
  starboardTack: document.querySelector("#starboardTack"),
  recommendation: document.querySelector("#recommendation"),
  reason: document.querySelector("#reason"),
  instrumentToggleBtn: document.querySelector("#instrumentToggleBtn"),
  instrumentCloseBtn: document.querySelector("#instrumentCloseBtn"),
  locateBtn: document.querySelector("#locateBtn"),
  mapOrientBtn: document.querySelector("#mapOrientBtn"),
  closeBtn: document.querySelector("#closeBtn"),
  closedScreen: document.querySelector("#closedScreen"),
  recordBtn: document.querySelector("#recordBtn"),
  recordIcon: document.querySelector("#recordIcon"),
  recordText: document.querySelector("#recordText"),
  panelToggleBtn: document.querySelector("#panelToggleBtn"),
  voiceBtn: document.querySelector("#voiceBtn"),
  setBuoyBtn: document.querySelector("#setBuoyBtn"),
  clearTrackBtn: document.querySelector("#clearTrackBtn")
};

init();

function init() {
  document.body.classList.add("in-menu");
  state.savedTracks = loadSavedTracks();
  initMap();
  bindControls();
  updateMapOrientationButton();
  updateBuoyButton();
  startGps();
  startCompass();
  render();
}

function initMap() {
  state.map = L.map("map", {
    zoomControl: false,
    attributionControl: false
  }).setView([fallbackPosition.lat, fallbackPosition.lon], 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19
  }).addTo(state.map);

  L.control.zoom({ position: "bottomleft" }).addTo(state.map);

  state.trackLine = L.polyline([], {
    color: "#f2c84b",
    weight: 4,
    opacity: 0.9
  }).addTo(state.map);

  state.guideLine = L.polyline([], {
    color: "#ff6f61",
    weight: 4,
    opacity: 0.95,
    dashArray: "12 10",
    lineCap: "round"
  }).addTo(state.map);

  state.map.on("click", (event) => {
    placeBuoyFromMap(event.latlng);
    render();
  });

  state.map.on("zoom move resize", updateDistanceScale);
  updateDistanceScale();
}

function bindControls() {
  el.raceMenuBtn.addEventListener("click", showRace);
  el.weatherMenuBtn.addEventListener("click", showWindDirection);
  el.compassMenuBtn.addEventListener("click", showCompass);
  el.vmgMenuBtn.addEventListener("click", showVmg);
  el.laylineMenuBtn.addEventListener("click", showLayline);
  el.startTimerMenuBtn.addEventListener("click", showStartTimer);
  el.raceTimerMenuBtn.addEventListener("click", showRaceTimer);
  el.gpsMenuBtn.addEventListener("click", showGps);
  el.savedMenuBtn.addEventListener("click", showSaved);
  el.infoMenuBtn.addEventListener("click", showInfo);
  el.exitMenuBtn.addEventListener("click", closeApp);
  el.savedBackBtn.addEventListener("click", showMenu);
  el.infoBackBtn.addEventListener("click", showMenu);
  el.compassBackBtn.addEventListener("click", showMenu);
  el.gpsBackBtn.addEventListener("click", showMenu);
  el.windBackBtn.addEventListener("click", showMenu);
  el.vmgBackBtn.addEventListener("click", showMenu);
  el.laylineBackBtn.addEventListener("click", showMenu);
  el.startTimerBackBtn.addEventListener("click", showMenu);
  el.raceTimerBackBtn.addEventListener("click", showMenu);
  el.trackPreviewCloseBtn.addEventListener("click", closeTrackPreview);
  el.instrumentToggleBtn.addEventListener("click", openInstrument);
  el.instrumentCloseBtn.addEventListener("click", closeInstrument);

  el.windSlider.addEventListener("input", () => {
    state.windFrom = quantizeDeg(Number(el.windSlider.value));
    render();
  });

  el.tackSlider.addEventListener("input", () => {
    state.tackAngle = quantizeDeg(Number(el.tackSlider.value));
    render();
  });

  el.locateBtn.addEventListener("click", () => {
    if (state.position) {
      state.map.setView([state.position.lat, state.position.lon], Math.max(state.map.getZoom(), 15));
    }
  });

  el.mapOrientBtn.addEventListener("click", toggleMapOrientation);
  el.closeBtn.addEventListener("click", showMenu);
  el.gpsStatus.addEventListener("click", toggleStatusMode);
  el.recordBtn.addEventListener("click", toggleRecording);
  el.panelToggleBtn.addEventListener("click", toggleControlPanel);

  el.voiceBtn.addEventListener("click", () => {
    setStatusMessage("VOICE non configurato");
  });

  el.setBuoyBtn.addEventListener("click", toggleBuoyPlacementLock);

  el.clearTrackBtn.addEventListener("click", () => {
    state.track = state.position ? [[state.position.lat, state.position.lon]] : [];
    state.trackLine.setLatLngs(state.track);
  });

  el.startMinusBtn.addEventListener("click", () => adjustStartTimer(-60));
  el.startPlusBtn.addEventListener("click", () => adjustStartTimer(60));
  el.startToggleBtn.addEventListener("click", toggleStartTimer);
  el.startResetBtn.addEventListener("click", resetStartTimer);
  el.raceToggleBtn.addEventListener("click", toggleRaceTimer);
  el.raceLapBtn.addEventListener("click", addRaceLap);
  el.raceResetBtn.addEventListener("click", resetRaceTimer);
}


function showMenu() {
  el.savedPage.hidden = true;
  el.infoPage.hidden = true;
  el.compassPage.hidden = true;
  el.gpsPage.hidden = true;
  el.windPage.hidden = true;
  el.vmgPage.hidden = true;
  el.laylinePage.hidden = true;
  el.startTimerPage.hidden = true;
  el.raceTimerPage.hidden = true;
  el.trackPreviewPage.hidden = true;
  el.mainMenu.hidden = false;
  closeInstrument();
  document.body.classList.add("in-menu");
}

function showRace() {
  el.mainMenu.hidden = true;
  el.savedPage.hidden = true;
  el.infoPage.hidden = true;
  el.compassPage.hidden = true;
  el.gpsPage.hidden = true;
  el.windPage.hidden = true;
  el.vmgPage.hidden = true;
  el.laylinePage.hidden = true;
  el.startTimerPage.hidden = true;
  el.raceTimerPage.hidden = true;
  el.trackPreviewPage.hidden = true;
  document.body.classList.remove("in-menu");
  el.closeBtn.title = "Torna alla home";
  el.closeBtn.setAttribute("aria-label", "Torna alla home");
  window.setTimeout(() => state.map?.invalidateSize(), 80);
}

function toggleMapOrientation() {
  state.mapLockedNorth = !state.mapLockedNorth;
  updateMapOrientationButton();
  updateMapOrientation(state.heading);
}

function updateMapOrientationButton() {
  el.mapOrientBtn.classList.toggle("is-locked", state.mapLockedNorth);
  el.mapOrientBtn.classList.toggle("is-free", !state.mapLockedNorth);
  el.mapOrientBtn.setAttribute(
    "aria-label",
    state.mapLockedNorth
      ? "Mappa bloccata a nord"
      : "Mappa libera con bussola"
  );
  el.mapOrientBtn.title = state.mapLockedNorth
    ? "Mappa bloccata a nord"
    : "Mappa libera con bussola";
}

function toggleControlPanel() {
  const isCollapsed = document.body.classList.toggle("panel-collapsed");
  el.panelToggleBtn.textContent = "C";
  el.panelToggleBtn.setAttribute(
    "aria-label",
    isCollapsed ? "Mostra comandi" : "Nascondi comandi"
  );
  window.setTimeout(() => state.map?.invalidateSize(), 240);
}

function toggleStatusMode() {
  state.statusMode = state.statusMode === "wind" ? "sailing" : "wind";
  updateStatusPill();
}

function toggleBuoyPlacementLock() {
  state.buoyPlacementLocked = !state.buoyPlacementLocked;
  updateBuoyButton();
}

function updateBuoyButton() {
  el.setBuoyBtn.classList.toggle("is-locked", state.buoyPlacementLocked);
  el.setBuoyBtn.setAttribute(
    "aria-label",
    state.buoyPlacementLocked ? "Sblocca posa boe" : "Blocca posa boe"
  );
}

function placeBuoyFromMap(latLng) {
  if (state.buoyPlacementLocked) return;

  const slot = state.nextBuoySlot;
  state.buoys[slot] = {
    lat: latLng.lat,
    lon: latLng.lng
  };
  state.nextBuoySlot = slot === 0 ? 1 : 0;

  state.targetBuoyIndex = state.buoys[0] ? 0 : 1;

  upsertBuoyMarker(slot);
  updateBuoyMarkers();
}

function setStatusMessage(message) {
  state.statusMessage = message;
  if (message.startsWith("Vento meteo")) {
    state.windStatusText = message;
  }
  updateStatusPill();
}

function updateStatusPill() {
  el.gpsStatus.textContent = state.statusMode === "sailing"
    ? state.currentSailingMode
    : state.windStatusText || state.statusMessage;
}

function openInstrument() {
  document.body.classList.add("instrument-expanded");
}

function closeInstrument() {
  document.body.classList.remove("instrument-expanded");
}

function showSaved() {
  renderTracksList();
  el.mainMenu.hidden = true;
  el.infoPage.hidden = true;
  el.compassPage.hidden = true;
  el.gpsPage.hidden = true;
  el.windPage.hidden = true;
  el.vmgPage.hidden = true;
  el.laylinePage.hidden = true;
  el.startTimerPage.hidden = true;
  el.raceTimerPage.hidden = true;
  el.trackPreviewPage.hidden = true;
  el.savedPage.hidden = false;
}

function showInfo() {
  el.mainMenu.hidden = true;
  el.savedPage.hidden = true;
  el.compassPage.hidden = true;
  el.gpsPage.hidden = true;
  el.windPage.hidden = true;
  el.vmgPage.hidden = true;
  el.laylinePage.hidden = true;
  el.startTimerPage.hidden = true;
  el.raceTimerPage.hidden = true;
  el.trackPreviewPage.hidden = true;
  el.infoPage.hidden = false;
}

function showCompass() {
  el.mainMenu.hidden = true;
  el.savedPage.hidden = true;
  el.infoPage.hidden = true;
  el.gpsPage.hidden = true;
  el.windPage.hidden = true;
  el.vmgPage.hidden = true;
  el.laylinePage.hidden = true;
  el.startTimerPage.hidden = true;
  el.raceTimerPage.hidden = true;
  el.trackPreviewPage.hidden = true;
  el.compassPage.hidden = false;
  updateSimpleReadouts();
  updateWindDirectionReadout();
  updateVmgReadout();
  updateLaylineReadout();
}

function showGps() {
  el.mainMenu.hidden = true;
  el.savedPage.hidden = true;
  el.infoPage.hidden = true;
  el.compassPage.hidden = true;
  el.windPage.hidden = true;
  el.vmgPage.hidden = true;
  el.laylinePage.hidden = true;
  el.startTimerPage.hidden = true;
  el.raceTimerPage.hidden = true;
  el.trackPreviewPage.hidden = true;
  el.gpsPage.hidden = false;
  updateSimpleReadouts();
}


function hideAllPages() {
  el.mainMenu.hidden = true;
  el.savedPage.hidden = true;
  el.infoPage.hidden = true;
  el.compassPage.hidden = true;
  el.gpsPage.hidden = true;
  el.windPage.hidden = true;
  el.vmgPage.hidden = true;
  el.laylinePage.hidden = true;
  el.startTimerPage.hidden = true;
  el.raceTimerPage.hidden = true;
  el.trackPreviewPage.hidden = true;
}

function showVmg() {
  hideAllPages();
  el.vmgPage.hidden = false;
  updateVmgReadout();
}

function showLayline() {
  hideAllPages();
  el.laylinePage.hidden = false;
  updateLaylineReadout();
}

function showStartTimer() {
  hideAllPages();
  el.startTimerPage.hidden = false;
  updateStartTimerReadout();
}

function showRaceTimer() {
  hideAllPages();
  el.raceTimerPage.hidden = false;
  updateRaceTimerReadout();
}


function showWindDirection() {
  el.mainMenu.hidden = true;
  el.savedPage.hidden = true;
  el.infoPage.hidden = true;
  el.compassPage.hidden = true;
  el.gpsPage.hidden = true;
  el.trackPreviewPage.hidden = true;
  el.windPage.hidden = false;
  updateWindDirectionReadout("Aggiornamento dati vento...");
  updateWeatherWind();
}

function closeApp() {
  if (state.isRecording) {
    stopRecording();
  }

  if (state.watchId !== null && "geolocation" in navigator) {
    navigator.geolocation.clearWatch(state.watchId);
    state.watchId = null;
  }

  document.body.classList.add("is-closed");
  el.closedScreen.hidden = false;
  window.setTimeout(() => window.close(), 50);
}

function toggleRecording() {
  if (state.isRecording) {
    stopRecording();
    return;
  }

  state.isRecording = true;
  state.recordedTrack = [];
  el.recordBtn.classList.add("is-recording");
  el.recordIcon.className = "record-square";
  el.recordText.textContent = "Stop";

  if (state.position) {
    state.recordedTrack.push({
      lat: state.position.lat,
      lon: state.position.lon,
      time: new Date().toISOString()
    });
  }

  setStatusMessage("Registrazione traccia");
}

function stopRecording() {
  state.isRecording = false;
  el.recordBtn.classList.remove("is-recording");
  el.recordIcon.className = "record-dot";
  el.recordText.textContent = "Record";

  if (state.recordedTrack.length < 2) {
    setStatusMessage("Traccia troppo breve");
    return;
  }

  const track = {
    id: `track-${Date.now()}`,
    name: `Traccia ${formatTrackDate(new Date())}`,
    createdAt: new Date().toISOString(),
    points: state.recordedTrack
  };

  state.savedTracks.unshift(track);
  state.savedTracks = state.savedTracks.slice(0, 30);
  saveTracks();
  renderTracksList();
  setStatusMessage(`Traccia salvata: ${track.points.length} punti`);
}

function startGps() {
  if (!("geolocation" in navigator)) {
    setStatusMessage("GPS non disponibile nel browser");
    useFallbackPosition("Posizione prova");
    return;
  }

  state.watchId = navigator.geolocation.watchPosition(
    (fix) => {
      const previousPosition = state.position;
      const pos = {
        lat: fix.coords.latitude,
        lon: fix.coords.longitude
      };
      state.position = pos;
      state.speedKnots = typeof fix.coords.speed === "number" && fix.coords.speed >= 0
        ? fix.coords.speed * 1.943844
        : state.speedKnots;
      if (previousPosition && distanceMeters(previousPosition.lat, previousPosition.lon, pos.lat, pos.lon) > 3) {
        state.courseOverGround = bearing(previousPosition.lat, previousPosition.lon, pos.lat, pos.lon);
      }
      state.track.push([pos.lat, pos.lon]);
      appendRecordedPoint(fix.coords);
      setStatusMessage(`GPS ${Math.round(fix.coords.accuracy)} m`);
      upsertBoatMarker();
      state.trackLine.setLatLngs(state.track);

      if (state.track.length === 1) {
        state.map.setView([pos.lat, pos.lon], 15);
        updateWeatherWind();
      }

      render();
    },
    (error) => {
      setStatusMessage(`GPS: ${error.message}`);
      useFallbackPosition("Posizione prova");
    },
    {
      enableHighAccuracy: true,
      maximumAge: 1000,
      timeout: 12000
    }
  );

  window.setTimeout(() => {
    if (!state.position) {
      useFallbackPosition("Posizione prova");
    }
  }, 3500);
}

function useFallbackPosition(label) {
  if (state.position) return;
  state.position = { ...fallbackPosition };
  state.buoys[0] = { ...fallbackBuoy };
  state.buoys[1] = null;
  state.targetBuoyIndex = 0;
  state.nextBuoySlot = 1;
  state.track = [[fallbackPosition.lat, fallbackPosition.lon]];
  setStatusMessage(`${label} 43.860435, 12.999125`);
  state.map.setView([fallbackPosition.lat, fallbackPosition.lon], 15);
  upsertBoatMarker();
  upsertBuoyMarker(0);
  updateBuoyMarkers();
  state.trackLine.setLatLngs(state.track);
  updateWeatherWind();
  render();
}

function startCompass() {
  window.addEventListener("deviceorientationabsolute", handleOrientation, true);
  window.addEventListener("deviceorientation", handleOrientation, true);
}

function handleOrientation(event) {
  let heading = null;

  if (typeof event.webkitCompassHeading === "number") {
    heading = event.webkitCompassHeading;
  } else if (event.absolute && typeof event.alpha === "number") {
    heading = normalize(360 - event.alpha);
  } else if (typeof event.alpha === "number") {
    heading = normalize(360 - event.alpha);
  }

  if (heading === null || Number.isNaN(heading)) return;
  state.heading = heading;
  render();
}

async function updateWeatherWind() {
  if (!state.position) {
    setStatusMessage("Serve prima una posizione GPS");
    return;
  }

  setStatusMessage("Leggo vento meteo...");
  const { lat, lon } = state.position;
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", lat.toFixed(5));
  url.searchParams.set("longitude", lon.toFixed(5));
  url.searchParams.set("current", "wind_direction_10m,wind_speed_10m");
  url.searchParams.set("wind_speed_unit", "kn");

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const direction = data.current?.wind_direction_10m;
    const speed = data.current?.wind_speed_10m;
    if (typeof direction !== "number") throw new Error("dato vento assente");

    state.windFrom = quantizeDeg(direction);
    el.windSlider.value = String(Math.round(state.windFrom));
    state.windStatusText = typeof speed === "number"
      ? `Vento meteo ${Math.round(speed)} kn`
      : "Vento meteo -- kn";
    updateStatusPill();
    updateWindDirectionReadout(state.windStatusText);
    render();
  } catch (error) {
    setStatusMessage(`Meteo non letto: ${error.message}`);
    updateWindDirectionReadout(`Meteo non letto: ${error.message}`);
  }
}

function upsertBoatMarker() {
  const latLng = [state.position.lat, state.position.lon];
  if (!state.boatMarker) {
    state.boatMarker = L.marker(latLng, {
      icon: createBoatMapIcon("neutral", 0),
      zIndexOffset: 500
    }).addTo(state.map);
  } else {
    state.boatMarker.setLatLng(latLng);
  }
}

function upsertBuoyMarker(index) {
  const buoy = state.buoys[index];
  if (!buoy) return;

  const latLng = [buoy.lat, buoy.lon];
  if (!state.buoyMarkers[index]) {
    state.buoyMarkers[index] = L.marker(latLng, {
      icon: createBuoyIcon(index),
      title: `Boa ${index + 1}`
    }).addTo(state.map);
  } else {
    state.buoyMarkers[index].setLatLng(latLng);
    state.buoyMarkers[index].setIcon(createBuoyIcon(index));
  }
}

function updateBuoyMarkers() {
  state.buoyMarkers.forEach((marker, index) => {
    if (!marker) return;
    marker.setIcon(createBuoyIcon(index));
    marker.setZIndexOffset(index === state.targetBuoyIndex ? 420 : 380);
  });
}

function createBuoyIcon(index) {
  const isTarget = index === state.targetBuoyIndex;
  return L.divIcon({
    className: "",
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    html: `<div class="buoy-map-icon ${isTarget ? "is-target" : ""}">${index + 1}</div>`
  });
}

function render() {
  updateTargetBuoyByDistance();

  const heading = state.heading === null ? null : quantizeDeg(state.heading);
  const wind = quantizeDeg(state.windFrom);
  const tack = quantizeDeg(state.tackAngle);
  const portHeading = normalize(wind + tack);
  const starboardHeading = normalize(wind - tack);
  const targetBuoy = getTargetBuoy();
  const buoyBearing = state.position && targetBuoy
    ? quantizeDeg(bearing(state.position.lat, state.position.lon, targetBuoy.lat, targetBuoy.lon))
    : null;
  const advice = tacticalAdvice(buoyBearing, wind, tack);
  const modeHeading = heading ?? state.courseOverGround ?? buoyBearing ?? advice.heading;

  el.headingReadout.textContent = formatDeg(heading);
  el.bigHeading.textContent = formatDeg(heading);
  el.cardinalReadout.textContent = heading === null ? "---" : cardinal(heading);
  el.windReadout.textContent = formatDeg(wind);
  el.buoyReadout.textContent = buoyBearing === null ? "---" : `B${state.targetBuoyIndex + 1} ${formatDeg(buoyBearing)}`;
  el.windOutput.textContent = formatDeg(wind);
  el.tackOutput.textContent = `${tack} deg`;
  el.recommendation.textContent = advice.label;
  el.reason.textContent = advice.reason;
  state.currentSailingMode = sailingMode(modeHeading, wind);
  updateStatusPill();

  rotate(el.windArrow, wind + 180);
  rotate(el.boatArrow, heading ?? 0);
  rotate(el.buoyArrow, buoyBearing ?? 0);
  el.buoyArrow.style.opacity = buoyBearing === null ? "0.25" : "1";
  rotate(el.portTack, portHeading);
  rotate(el.starboardTack, starboardHeading);
  updateBoatMapIcon(advice, modeHeading, wind);
  updateWindMapMarker(wind);
  updateGuideLine();
  updateBuoyMarkers();
  updateMapOrientation(heading);
  updateSimpleReadouts();
  updateWindDirectionReadout();
}


function updateWindDirectionReadout(message) {
  const wind = quantizeDeg(state.windFrom);
  el.windDirectionDegReadout.textContent = `${String(wind).padStart(3, "0")}°`;
  el.windDirectionCardinalReadout.textContent = cardinal(wind);
  el.windDirectionSourceReadout.textContent = message || state.windStatusText || "Dati meteo GPS";
}

function updateSimpleReadouts() {
  const heading = state.heading === null ? null : quantizeDeg(state.heading);
  el.compassOnlyReadout.textContent = heading === null
    ? "---°"
    : `${String(heading).padStart(3, "0")}°`;
  if (el.compassCardinalReadout) {
    el.compassCardinalReadout.textContent = heading === null ? "---" : cardinal(heading);
  }
  if (el.compassNeedleLarge) {
    rotate(el.compassNeedleLarge, heading ?? 0);
  }

  if (!state.position) {
    el.gpsLatReadout.textContent = "--°--.----'N";
    el.gpsLonReadout.textContent = "--°--.----'E";
    return;
  }

  el.gpsLatReadout.textContent = formatCoordinate(state.position.lat, "lat");
  el.gpsLonReadout.textContent = formatCoordinate(state.position.lon, "lon");
}


function updateVmgReadout() {
  if (!el.vmgValueReadout) return;
  const targetBuoy = getTargetBuoy();
  const course = state.courseOverGround ?? state.heading;
  const wind = quantizeDeg(state.windFrom);
  const speed = typeof state.speedKnots === "number" ? state.speedKnots : null;
  const targetBearing = state.position && targetBuoy
    ? quantizeDeg(bearing(state.position.lat, state.position.lon, targetBuoy.lat, targetBuoy.lon))
    : null;

  if (speed === null || course === null || targetBearing === null) {
    el.vmgValueReadout.textContent = "--.- kn";
    el.vmgSpeedReadout.textContent = speed === null ? "--.- kn" : `${speed.toFixed(1)} kn`;
    el.vmgCourseReadout.textContent = course === null ? "---" : formatDeg(course);
    el.vmgTargetReadout.textContent = targetBearing === null ? "---" : formatDeg(targetBearing);
    el.vmgWindReadout.textContent = formatDeg(wind);
    el.vmgNoteReadout.textContent = "Serve GPS in movimento e una boa attiva per calcolare la VMG.";
    return;
  }

  const vmg = speed * Math.cos(toRad(angleDiff(course, targetBearing)));
  el.vmgValueReadout.textContent = `${vmg.toFixed(1)} kn`;
  el.vmgSpeedReadout.textContent = `${speed.toFixed(1)} kn`;
  el.vmgCourseReadout.textContent = formatDeg(course);
  el.vmgTargetReadout.textContent = formatDeg(targetBearing);
  el.vmgWindReadout.textContent = `${formatDeg(wind)} ${cardinal(wind)}`;
  el.vmgNoteReadout.textContent = vmg >= 0
    ? "Avanzamento positivo verso la boa attiva."
    : "VMG negativa: ti stai allontanando dalla boa attiva.";
}

function updateLaylineReadout() {
  if (!el.laylineAdviceReadout) return;
  const wind = quantizeDeg(state.windFrom);
  const tack = quantizeDeg(state.tackAngle);
  const targetBuoy = getTargetBuoy();
  const buoyBearing = state.position && targetBuoy
    ? quantizeDeg(bearing(state.position.lat, state.position.lon, targetBuoy.lat, targetBuoy.lon))
    : null;
  const advice = tacticalAdvice(buoyBearing, wind, tack);

  el.laylineAdviceReadout.textContent = advice.label;
  el.laylineStarboardReadout.textContent = formatDeg(normalize(wind - tack));
  el.laylinePortReadout.textContent = formatDeg(normalize(wind + tack));
  el.laylineBuoyReadout.textContent = buoyBearing === null ? "---" : `B${state.targetBuoyIndex + 1} ${formatDeg(buoyBearing)}`;
  el.laylineTackReadout.textContent = `${tack}°`;
  el.laylineReasonReadout.textContent = advice.reason;
}

function adjustStartTimer(deltaSeconds) {
  if (state.startTimerInterval) return;
  state.startTimerDefaultSeconds = Math.max(60, Math.min(900, state.startTimerDefaultSeconds + deltaSeconds));
  state.startTimerSeconds = state.startTimerDefaultSeconds;
  updateStartTimerReadout();
}

function toggleStartTimer() {
  if (state.startTimerInterval) {
    window.clearInterval(state.startTimerInterval);
    state.startTimerInterval = null;
    el.startToggleBtn.textContent = "Start";
    return;
  }

  el.startToggleBtn.textContent = "Pausa";
  state.startTimerInterval = window.setInterval(() => {
    state.startTimerSeconds = Math.max(0, state.startTimerSeconds - 1);
    updateStartTimerReadout();
    if (state.startTimerSeconds === 0) {
      window.clearInterval(state.startTimerInterval);
      state.startTimerInterval = null;
      el.startToggleBtn.textContent = "Start";
      setStatusMessage("Partenza!");
    }
  }, 1000);
}

function resetStartTimer() {
  if (state.startTimerInterval) {
    window.clearInterval(state.startTimerInterval);
    state.startTimerInterval = null;
  }
  state.startTimerSeconds = state.startTimerDefaultSeconds;
  el.startToggleBtn.textContent = "Start";
  updateStartTimerReadout();
}

function updateStartTimerReadout() {
  if (!el.startTimerReadout) return;
  const minutes = Math.floor(state.startTimerSeconds / 60);
  const seconds = state.startTimerSeconds % 60;
  el.startTimerReadout.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function toggleRaceTimer() {
  if (state.raceTimerInterval) {
    state.raceTimerElapsedMs += Date.now() - state.raceTimerStartedAt;
    state.raceTimerStartedAt = null;
    window.clearInterval(state.raceTimerInterval);
    state.raceTimerInterval = null;
    el.raceToggleBtn.textContent = "Start";
    updateRaceTimerReadout();
    return;
  }

  state.raceTimerStartedAt = Date.now();
  el.raceToggleBtn.textContent = "Pausa";
  state.raceTimerInterval = window.setInterval(updateRaceTimerReadout, 250);
}

function resetRaceTimer() {
  if (state.raceTimerInterval) {
    window.clearInterval(state.raceTimerInterval);
    state.raceTimerInterval = null;
  }
  state.raceTimerStartedAt = null;
  state.raceTimerElapsedMs = 0;
  state.raceLaps = [];
  el.raceToggleBtn.textContent = "Start";
  renderLaps();
  updateRaceTimerReadout();
}

function addRaceLap() {
  const elapsed = currentRaceElapsedMs();
  if (elapsed <= 0) return;
  state.raceLaps.unshift(elapsed);
  state.raceLaps = state.raceLaps.slice(0, 8);
  renderLaps();
}

function currentRaceElapsedMs() {
  return state.raceTimerElapsedMs + (state.raceTimerStartedAt ? Date.now() - state.raceTimerStartedAt : 0);
}

function updateRaceTimerReadout() {
  if (!el.raceTimerReadout) return;
  el.raceTimerReadout.textContent = formatDuration(currentRaceElapsedMs());
}

function renderLaps() {
  if (!el.lapsList) return;
  el.lapsList.innerHTML = state.raceLaps
    .map((lap, index) => `<div><span>Giro ${state.raceLaps.length - index}</span><strong>${formatDuration(lap)}</strong></div>`)
    .join("");
}

function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getTargetBuoy() {
  return state.buoys[state.targetBuoyIndex] ?? state.buoys[0] ?? state.buoys[1];
}

function updateTargetBuoyByDistance() {
  if (!state.position || !state.buoys[0] || !state.buoys[1]) return;

  const target = state.buoys[state.targetBuoyIndex];
  if (!target) return;

  const distance = distanceMeters(state.position.lat, state.position.lon, target.lat, target.lon);
  if (distance > 20) return;

  state.targetBuoyIndex = state.targetBuoyIndex === 0 ? 1 : 0;
}

function updateWindMapMarker(windFrom) {
  if (!state.position) return;

  const markerPoint = destinationPoint(state.position.lat, state.position.lon, 45, 180);
  const latLng = [markerPoint.lat, markerPoint.lon];
  const windTo = normalize(windFrom + 180);

  if (!state.windMarker) {
    state.windMarker = L.marker(latLng, {
      icon: createWindMapIcon(windTo),
      interactive: false,
      zIndexOffset: 450
    }).addTo(state.map);
    return;
  }

  state.windMarker.setLatLng(latLng);
  state.windMarker.setIcon(createWindMapIcon(windTo));
}

function updateDistanceScale() {
  if (!state.map || !el.distanceScale || !el.distanceScaleLabel) return;

  const size = state.map.getSize();
  if (!size.x || !size.y) return;

  const centerY = size.y / 2;
  const p1 = state.map.containerPointToLatLng([size.x / 2 - 50, centerY]);
  const p2 = state.map.containerPointToLatLng([size.x / 2 + 50, centerY]);
  const metersPerPixel = p1.distanceTo(p2) / 100;
  const maxPixels = Math.min(92, Math.max(58, size.x * 0.24));
  const scaleMeters = niceScaleDistance(metersPerPixel * maxPixels);
  const scalePixels = Math.max(36, Math.round(scaleMeters / metersPerPixel));

  el.distanceScale.style.setProperty("--scale-size", `${scalePixels}px`);
  el.distanceScaleLabel.textContent = formatScaleDistance(scaleMeters);
}

function niceScaleDistance(maxMeters) {
  const steps = [1, 2, 5];
  const power = Math.pow(10, Math.floor(Math.log10(maxMeters)));
  let best = power;

  for (const multiplier of steps) {
    const candidate = multiplier * power;
    if (candidate <= maxMeters) best = candidate;
  }

  return best;
}

function formatScaleDistance(meters) {
  if (meters >= 1000) {
    return `${Number((meters / 1000).toFixed(meters >= 10000 ? 0 : 1))} km`;
  }

  return `${Math.round(meters)} m`;
}

function createWindMapIcon(windTo) {
  return L.divIcon({
    className: "",
    iconSize: [54, 54],
    iconAnchor: [27, 27],
    html: `
      <div class="wind-map-icon" style="--wind-heading:${normalize(windTo)}deg">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `
  });
}

function updateBoatMapIcon(advice, boatHeading, windFrom) {
  if (!state.boatMarker) return;

  const side = boatSideFromWind(boatHeading, windFrom, advice);
  const iconHeading = boatHeading ?? advice.heading ?? 0;
  state.boatMarker.setIcon(createBoatMapIcon(side, iconHeading));
}

function boatSideFromWind(boatHeading, windFrom, advice) {
  if (boatHeading === null || Number.isNaN(boatHeading)) {
    return advice.label.includes("DRITTA") || advice.label.includes("DX")
      ? "starboard"
      : advice.label.includes("SINISTRA") || advice.label.includes("SX")
        ? "port"
        : "neutral";
  }

  const windAngle = angleDiff(boatHeading, windFrom);
  if (windAngle < 35) return "neutral";
  if (windAngle >= 165) return "downwind";

  const relativeWind = normalize(windFrom - boatHeading);
  return relativeWind > 0 && relativeWind <= 180 ? "starboard" : "port";
}

function createBoatMapIcon(side, heading) {
  const boatPath = "M50 4 C22 48 7 98 14 170 L86 170 C93 98 78 48 50 4 Z";
  const safeHeading = normalize(heading);
  const gradientId = `boatDownwindGradient-${Math.round(safeHeading)}`;
  const downwindDefs = side === "downwind"
    ? `
          <defs>
            <linearGradient id="${gradientId}" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#e34242"></stop>
              <stop offset="50%" stop-color="#e34242"></stop>
              <stop offset="50%" stop-color="#21c06b"></stop>
              <stop offset="100%" stop-color="#21c06b"></stop>
            </linearGradient>
          </defs>`
    : "";
  const downwindFill = side === "downwind" ? ` style="fill:url(#${gradientId})"` : "";

  return L.divIcon({
    className: "",
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    html: `
      <div class="boat-map-icon boat-map-${side}" style="--boat-heading:${safeHeading}deg">
        <span class="boat-map-shadow"></span>
        <svg class="boat-map-shape" viewBox="0 0 100 180" aria-hidden="true">
          ${downwindDefs}
          <path class="boat-map-shape-halo" d="${boatPath}"></path>
          <path class="boat-map-shape-fill" d="${boatPath}"${downwindFill}></path>
        </svg>
      </div>
    `
  });
}

function updateMapOrientation(heading) {
  const pane = state.map?.getPane("mapPane");
  if (!pane) return;

  pane.style.transformOrigin = "50% 50%";
  pane.style.transition = "transform 160ms linear";

  const base = pane.style.transform.replace(/\s?rotate\([^)]*\)/, "");
  if (state.mapLockedNorth || heading === null) {
    pane.style.transform = base;
    return;
  }

  pane.style.transform = `${base} rotate(${-normalize(heading)}deg)`;
}

function tacticalAdvice(buoyBearing, windFrom, tackAngle) {
  if (buoyBearing === null) {
    return {
      label: "--",
      reason: "Sblocca BOA e tocca la mappa",
      heading: null
    };
  }

  const windDiff = angleDiff(buoyBearing, windFrom);
  const downwindCenter = normalize(windFrom + 180);
  const runAngle = 35;

  if (windDiff <= 90) {
    const port = normalize(windFrom + tackAngle);
    const starboard = normalize(windFrom - tackAngle);
    const best = angleDiff(buoyBearing, port) < angleDiff(buoyBearing, starboard)
      ? { label: "MURA DRITTA", heading: port }
      : { label: "MURA SINISTRA", heading: starboard };

    return {
      label: best.label,
      reason: `Bolina verso ${formatDeg(best.heading)}`,
      heading: best.heading
    };
  }

  if (angleDiff(buoyBearing, downwindCenter) <= 80) {
    const leftGybe = normalize(downwindCenter - runAngle);
    const rightGybe = normalize(downwindCenter + runAngle);
    const best = angleDiff(buoyBearing, leftGybe) < angleDiff(buoyBearing, rightGybe)
      ? { label: "STRAMBA SX", heading: leftGybe }
      : { label: "STRAMBA DX", heading: rightGybe };

    return {
      label: best.label,
      reason: `Poppa VMG ${formatDeg(best.heading)}`,
      heading: best.heading
    };
  }

  return {
    label: "ROTA DIRETTA",
    reason: `Traverso su ${formatDeg(buoyBearing)}`,
    heading: buoyBearing
  };
}

function sailingMode(boatHeading, windFrom) {
  if (boatHeading === null || Number.isNaN(boatHeading)) return "---";

  const angle = angleDiff(boatHeading, windFrom);
  if (angle < 35) return "Angolo morto";
  if (angle < 50) return "Bolina stretta";
  if (angle < 80) return "Bolina larga";
  if (angle < 105) return "Traverso";
  if (angle < 135) return "Lasco";
  if (angle < 165) return "Gran lasco";
  return "Poppa";
}

function updateGuideLine() {
  const targetBuoy = getTargetBuoy();
  if (!state.guideLine || !state.position || !targetBuoy) {
    state.guideLine?.setLatLngs([]);
    return;
  }

  const start = [state.position.lat, state.position.lon];
  const end = [targetBuoy.lat, targetBuoy.lon];
  state.guideLine.setLatLngs([start, end]);
}

function rotate(node, degrees) {
  node.style.transform = `rotate(${normalize(degrees)}deg)`;
}

function normalize(value) {
  return ((value % 360) + 360) % 360;
}

function quantizeDeg(value) {
  return normalize(Math.round(normalize(value) / 5) * 5);
}

function angleDiff(a, b) {
  const diff = Math.abs(normalize(a) - normalize(b));
  return Math.min(diff, 360 - diff);
}

function bearing(lat1, lon1, lat2, lon2) {
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const deltaLon = toRad(lon2 - lon1);
  const y = Math.sin(deltaLon) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLon);
  return normalize(toDeg(Math.atan2(y, x)));
}

function destinationPoint(lat, lon, heading, meters) {
  const radius = 6371000;
  const angularDistance = meters / radius;
  const bearingRad = toRad(heading);
  const latRad = toRad(lat);
  const lonRad = toRad(lon);
  const endLat = Math.asin(
    Math.sin(latRad) * Math.cos(angularDistance) +
    Math.cos(latRad) * Math.sin(angularDistance) * Math.cos(bearingRad)
  );
  const endLon = lonRad + Math.atan2(
    Math.sin(bearingRad) * Math.sin(angularDistance) * Math.cos(latRad),
    Math.cos(angularDistance) - Math.sin(latRad) * Math.sin(endLat)
  );

  return {
    lat: toDeg(endLat),
    lon: normalizeLon(toDeg(endLon))
  };
}

function normalizeLon(value) {
  return ((value + 540) % 360) - 180;
}

function distanceMeters(lat1, lon1, lat2, lon2) {
  const radius = 6371000;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const deltaPhi = toRad(lat2 - lat1);
  const deltaLambda = toRad(lon2 - lon1);
  const a = Math.sin(deltaPhi / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) ** 2;
  return 2 * radius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(value) {
  return value * Math.PI / 180;
}

function toDeg(value) {
  return value * 180 / Math.PI;
}

function formatDeg(value) {
  if (value === null || Number.isNaN(value)) return "---";
  return `${String(quantizeDeg(value)).padStart(3, "0")} deg`;
}

function formatCoordinate(value, axis) {
  const hemisphere = axis === "lat"
    ? value >= 0 ? "N" : "S"
    : value >= 0 ? "E" : "W";
  const absolute = Math.abs(value);
  const degrees = Math.floor(absolute);
  const minutes = (absolute - degrees) * 60;
  const degreeWidth = axis === "lat" ? 2 : 3;

  return `${String(degrees).padStart(degreeWidth, "0")}°${minutes.toFixed(4).padStart(7, "0")}'${hemisphere}`;
}

function cardinal(degrees) {
  const labels = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
  return labels[Math.round(normalize(degrees) / 45) % 8];
}

function appendRecordedPoint(coords) {
  if (!state.isRecording) return;

  state.recordedTrack.push({
    lat: coords.latitude,
    lon: coords.longitude,
    accuracy: coords.accuracy,
    speed: coords.speed,
    heading: coords.heading,
    time: new Date().toISOString()
  });
}

function renderTracksList() {
  if (state.savedTracks.length === 0) {
    el.tracksList.innerHTML = '<div class="track-item"><div><strong>Nessuna traccia</strong><span>Premi Record nella schermata Regata.</span></div></div>';
    return;
  }

  el.tracksList.innerHTML = "";
  state.savedTracks.forEach((track) => {
    const row = document.createElement("div");
    row.className = "track-item";

    const info = document.createElement("div");
    const name = document.createElement("strong");
    const detail = document.createElement("span");
    const stats = calculateTrackStats(track);
    name.textContent = track.name;
    detail.textContent = `${track.points.length} punti - ${formatTrackDate(new Date(track.createdAt))} - ${formatDistance(stats.distanceMeters)}`;
    info.append(name, detail);

    const previewButton = document.createElement("button");
    previewButton.type = "button";
    previewButton.textContent = "Mappa";
    previewButton.addEventListener("click", () => openTrackPreview(track));

    const exportButton = document.createElement("button");
    exportButton.type = "button";
    exportButton.textContent = "KMZ";
    exportButton.addEventListener("click", () => downloadKmz(track));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Elimina";
    deleteButton.addEventListener("click", () => {
      state.savedTracks = state.savedTracks.filter((item) => item.id !== track.id);
      saveTracks();
      renderTracksList();
    });

    row.append(info, previewButton, exportButton, deleteButton);
    el.tracksList.append(row);
  });
}

function openTrackPreview(track) {
  const latLngs = track.points.map((point) => [point.lat, point.lon]);
  if (latLngs.length === 0) return;

  const stats = calculateTrackStats(track);
  el.trackPreviewTitle.textContent = track.name;
  el.trackPreviewTime.textContent = formatDuration(stats.durationMs);
  el.trackPreviewDistance.textContent = formatDistance(stats.distanceMeters);
  el.trackPreviewAvgSpeed.textContent = formatKnots(stats.avgSpeedKnots);
  el.trackPreviewPage.hidden = false;

  if (!state.previewMap) {
    state.previewMap = L.map(el.trackPreviewMap, {
      zoomControl: true,
      attributionControl: false
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19
    }).addTo(state.previewMap);

    state.previewLine = L.polyline([], {
      color: "#f2c84b",
      weight: 5,
      opacity: 0.96
    }).addTo(state.previewMap);
  }

  window.setTimeout(() => {
    state.previewMap.invalidateSize();
    state.previewLine.setLatLngs(latLngs);
    state.previewMap.fitBounds(state.previewLine.getBounds(), {
      padding: [24, 24],
      maxZoom: 17
    });
  }, 80);
}

function closeTrackPreview() {
  el.trackPreviewPage.hidden = true;
}

function calculateTrackStats(track) {
  const points = Array.isArray(track.points) ? track.points : [];
  let distance = 0;

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    distance += distanceMeters(previous.lat, previous.lon, current.lat, current.lon);
  }

  const firstTime = points[0]?.time ? new Date(points[0].time).getTime() : new Date(track.createdAt).getTime();
  const lastTime = points.at(-1)?.time ? new Date(points.at(-1).time).getTime() : firstTime;
  const durationMs = Number.isFinite(firstTime) && Number.isFinite(lastTime) && lastTime > firstTime
    ? lastTime - firstTime
    : 0;
  const hours = durationMs / 3600000;
  const avgSpeedKnots = hours > 0 ? (distance / 1852) / hours : null;

  return {
    distanceMeters: distance,
    durationMs,
    avgSpeedKnots
  };
}

function formatDistance(meters) {
  if (!Number.isFinite(meters)) return "--";
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(2)} km`;
}

function formatKnots(value) {
  if (!Number.isFinite(value)) return "--.- kn";
  return `${value.toFixed(1)} kn`;
}

function loadSavedTracks() {
  try {
    return JSON.parse(localStorage.getItem(tracksStorageKey) || "[]");
  } catch {
    return [];
  }
}

function saveTracks() {
  localStorage.setItem(tracksStorageKey, JSON.stringify(state.savedTracks));
}

function downloadKmz(track) {
  const kml = buildKml(track);
  const kmz = createKmz("doc.kml", kml);
  const url = URL.createObjectURL(kmz);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${safeFilename(track.name)}.kmz`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildKml(track) {
  const coordinates = track.points
    .map((point) => `${point.lon},${point.lat},0`)
    .join(" ");

  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escapeXml(track.name)}</name>
    <Placemark>
      <name>${escapeXml(track.name)}</name>
      <Style>
        <LineStyle>
          <color>ff4bc8f2</color>
          <width>4</width>
        </LineStyle>
      </Style>
      <LineString>
        <tessellate>1</tessellate>
        <coordinates>${coordinates}</coordinates>
      </LineString>
    </Placemark>
  </Document>
</kml>`;
}

function createKmz(filename, text) {
  const encoder = new TextEncoder();
  const nameBytes = encoder.encode(filename);
  const data = encoder.encode(text);
  const crc = crc32(data);
  const localHeader = new Uint8Array(30 + nameBytes.length);
  const localView = new DataView(localHeader.buffer);
  localView.setUint32(0, 0x04034b50, true);
  localView.setUint16(4, 20, true);
  localView.setUint16(8, 0, true);
  localView.setUint16(10, 0, true);
  localView.setUint32(14, crc, true);
  localView.setUint32(18, data.length, true);
  localView.setUint32(22, data.length, true);
  localView.setUint16(26, nameBytes.length, true);
  localHeader.set(nameBytes, 30);

  const centralHeader = new Uint8Array(46 + nameBytes.length);
  const centralView = new DataView(centralHeader.buffer);
  centralView.setUint32(0, 0x02014b50, true);
  centralView.setUint16(4, 20, true);
  centralView.setUint16(6, 20, true);
  centralView.setUint16(10, 0, true);
  centralView.setUint16(12, 0, true);
  centralView.setUint32(16, crc, true);
  centralView.setUint32(20, data.length, true);
  centralView.setUint32(24, data.length, true);
  centralView.setUint16(28, nameBytes.length, true);
  centralHeader.set(nameBytes, 46);

  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  const centralOffset = localHeader.length + data.length;
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, 1, true);
  endView.setUint16(10, 1, true);
  endView.setUint32(12, centralHeader.length, true);
  endView.setUint32(16, centralOffset, true);

  return new Blob([localHeader, data, centralHeader, end], {
    type: "application/vnd.google-earth.kmz"
  });
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = crc32Table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const crc32Table = Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  return value >>> 0;
});

function formatTrackDate(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
}

function safeFilename(value) {
  return value.replace(/[^a-z0-9_-]+/gi, "-").replace(/^-|-$/g, "");
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
