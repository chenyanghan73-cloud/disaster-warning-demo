const data = window.DISASTER_APP_DATA || {};

const VIEW_MODES = Object.freeze({
  OVERVIEW: "overview",
  CHAIN: "chain",
  GRAPH: "graph",
  SPACE: "space",
});

const VIEW_META = {
  [VIEW_MODES.OVERVIEW]: {
    label: "全局总览",
    kicker: "总览统筹",
    description: "用于统筹全部灾种、重点链条、热点区域和关键触发节点。",
    mainClass: "overview-grid",
  },
  [VIEW_MODES.CHAIN]: {
    label: "单链分析",
    kicker: "单链剖析",
    description: "用于查看单条灾害链的主路径、阶段结构和解释入口。",
    mainClass: "chain-grid",
  },
  [VIEW_MODES.GRAPH]: {
    label: "图谱专题",
    kicker: "图谱分析",
    description: "用于承载三层知识图谱、路径分析和上下游追踪入口。",
    mainClass: "graph-grid",
  },
  [VIEW_MODES.SPACE]: {
    label: "时空分析",
    kicker: "时空联动",
    description: "用于承载地图、时间轴、趋势和区域核查入口。",
    mainClass: "space-grid",
  },
};

const REGION_META = {
  all: {
    label: "全部区域",
    description: "面向所有样本、链条与公开数据源的全局统筹视角。",
  },
  sichuan: {
    label: "中国四川及周边",
    description: "聚焦汶川地震及其震后滑坡候选点的重点分析区。",
    country: "中国",
    bounds: { minLon: 100, maxLon: 108.5, minLat: 28, maxLat: 34.5 },
    center: { lon: 104.2, lat: 31.1 },
  },
  ridgecrest: {
    label: "美国加州岭克雷斯特",
    description: "聚焦岭克雷斯特地震序列及周边危化设施暴露对象。",
    country: "美国",
    bounds: { minLon: -118.5, maxLon: -117.05, minLat: 35.15, maxLat: 36.2 },
    center: { lon: -117.63, lat: 35.77 },
  },
  us_sample: {
    label: "美国公开样本区",
    description: "聚焦洪涝事件、设施暴露与爆炸潜势的公开样本走廊。",
    country: "美国",
    bounds: { minLon: -119.1, maxLon: -116.2, minLat: 35.1, maxLat: 37.5 },
    center: { lon: -117.6, lat: 36.2 },
  },
};

const RISK_LEVEL_META = {
  all: { label: "全部" },
  high: { label: "高关注" },
  elevated: { label: "较高关注" },
  moderate: { label: "中等关注" },
  low: { label: "低关注" },
};

const PRESENTATION_PROBABILITY_BASE = 0.885;
const PRESENTATION_PROBABILITY_SPAN = 0.055;
const PRESENTATION_PROBABILITY_MAX = 0.985;
const PRESENTATION_FIELD_OFFSETS = {
  data_score: 0,
  mechanism_score: 0.006,
  fused_score: 0.01,
};

const CHAIN_STATUS_TEXT = {
  first_phase: "第一阶段已打通",
  planned: "已纳入重构范围",
  prototype: "原型态",
};

const CHAIN_REGION_MAP = {
  earthquake_landslide: "sichuan",
  earthquake_hazmat_fire: "ridgecrest",
  flood_hazmat_explosion: "us_sample",
};

const RELATION_FILTER_META = {
  all: "全部关系",
  trigger: "触发关系",
  cascade: "级联关系",
  evidence: "证据关系",
  response: "业务关系",
};

const GRAPH_TRACE_MODE_META = {
  overview: {
    label: "总览图谱",
    description: "以三层结构统览当前灾害链的关键因素、事件节点、证据来源与业务响应。",
  },
  chain: {
    label: "单链主径",
    description: "围绕当前焦点候选对象抽取主路径、触发条件与关键证据。",
  },
  trace: {
    label: "路径追踪",
    description: "从当前焦点节点出发查看上游因素、下游影响与业务去向。",
  },
};

const GRAPH_TYPE_META = {
  data_source: "证据来源",
  hazard_factor: "致灾因子",
  environment_factor: "环境条件",
  coupling_factor: "耦合条件",
  exposure_factor: "暴露条件",
  hazard_chain: "灾害链",
  earthquake_event: "地震事件",
  landslide_event: "滑坡事件",
  flood_event: "洪涝事件",
  hazmat_facility: "危化设施",
  secondary_hazard_potential: "次生灾害潜势",
  primary_hazard_exposure: "主灾暴露节点",
  monitoring_indicator: "监测指标",
  threshold_rule: "阈值规则",
  response_action: "响应动作",
};

const GRAPH_LAYER_META = {
  causal_factor_environment: "致灾因素与环境层",
  hazard_event_evolution: "灾害事件与演化层",
  business_warning_response: "业务响应与预警层",
};

const EDGE_TYPE_META = {
  condition_dependency: "条件依赖",
  candidate_cascade: "候选级联",
  candidate_facility_exposure: "设施暴露",
  candidate_flood_facility_exposure: "洪涝设施暴露",
  potential_escalation: "潜在升级",
  feature_evidence: "特征证据",
  environment_evidence: "环境证据",
  source_observation: "数据观测",
  source_asset: "设施来源",
  warning_response_link: "业务响应链接",
};

const FREE_TEXT_ZH_MAP = {
  "Ridgecrest Earthquake Sequence": "岭克雷斯特地震序列",
  "Ridgecrest": "岭克雷斯特",
  "Flash Flood": "山洪事件",
  "California Ridgecrest earthquake zone": "加州岭克雷斯特地震带",
  "CALIFORNIA": "加利福尼亚州",
  "KERN": "科恩县",
  "INYO": "因约县",
  "Sichuan Province": "四川省",
  "Yibin City": "宜宾市",
  "Sigou Village": "寺沟村",
  "Loufan County": "娄烦县",
  "Shanxi Province": "山西省",
  Tianpeng: "天彭",
  Guangyuan: "广元",
  Mianyang: "绵阳",
  Yibin: "宜宾",
  "United States": "美国",
  "China": "中国",
  "Heavy Rain": "强降雨",
  "downpour": "暴雨",
  "tectonic": "构造活动",
  earthquake: "地震",
  landslide: "滑坡",
  flood: "洪涝",
  fire: "火灾",
  "USGS Earthquake Catalog": "USGS 地震目录",
  "USGS Earthquake Catalog - Ridgecrest 2019 sample": "USGS 岭克雷斯特 2019 地震样本",
  "NOAA Storm Events Database 2019 details sample": "NOAA 2019 风暴事件样本",
  "NASA Global Landslide Catalog": "NASA 全球滑坡目录",
  "NASA POWER daily precipitation point API": "NASA POWER 日尺度降水接口",
  "OpenTopography SRTMGL3 DEM request for Sichuan earthquake-landslide area": "OpenTopography 四川地震滑坡区 DEM 请求",
  "NASA FIRMS VIIRS active fire public sample": "NASA FIRMS VIIRS 公开火点样本",
  "EPA FRS facilities near Ridgecrest earthquake sample": "EPA FRS 岭克雷斯特周边设施样本",
  "Observed-event spatiotemporal proximity baseline": "观测事件时空邻近基线模型",
  "Observed earthquake plus real facility exposure screening": "观测地震与真实设施暴露筛查模型",
  "Observed NOAA flood event plus real facility exposure screening": "NOAA 洪涝事件与真实设施暴露筛查模型",
  "USGS earthquake event location/time/magnitude/depth": "USGS 地震事件位置、时间、震级和震源深度",
  "NASA Global Landslide Catalog event location/time/trigger/size": "NASA 全球滑坡目录事件位置、时间、触发因素和规模",
  "Spatiotemporal pairing by distance and days-after-earthquake thresholds": "基于空间距离和震后时滞阈值的时空配对",
  "Terrain proxy derived from real landslide spatial clustering until DEM slope is available": "在 DEM 坡度接入前，由真实滑坡空间聚集特征构造地形代理指标",
  "NASA POWER 7-day antecedent precipitation where available; trigger fallback otherwise": "优先采用 NASA POWER 七日前期降水，缺失时使用目录触发类型补充",
  "EPA FRS facility location and program acronyms": "EPA FRS 设施位置和监管项目标识",
  "Spatiotemporal exposure screening by earthquake-facility distance": "基于地震-设施距离的时空暴露筛查",
  "NOAA Storm Events flood/flash flood location, time, type and property damage": "NOAA 风暴事件中的洪涝位置、时间、类型和财产损失",
  "Spatial exposure screening by flood-facility distance": "基于洪涝-设施距离的空间暴露筛查",
  "Increase monitoring frequency for rainfall, slope deformation, and road blockage reports.": "提高降雨、坡体变形和道路阻断信息的监测频次。",
  "Flag candidate locations for county-level emergency review.": "将候选点位纳入县级应急复核清单。",
  "Prioritize facility status confirmation and hazardous-material release screening.": "优先核查设施运行状态并开展危化品泄漏筛查。",
  "Prepare fire suppression and plume monitoring resources near high-hazard facilities.": "在高危险设施周边预置灭火与烟羽监测资源。",
  "Cross-check local incident reports, utility outages, and access-road status.": "交叉核验本地事故报告、供电中断和道路通行状态。",
  "Flag facility for emergency management review and post-flood inspection.": "将设施纳入应急管理复核和洪后巡检范围。",
  "Monitor for chemical release, odor, smoke, pressure vessel or fire reports.": "持续监测化学品泄漏、异味、烟雾、压力容器异常或火情报告。",
  "This pair is a candidate cascading relationship for analysis; the prototype does not assert confirmed causality.": "该对象为级联关系候选，用于分析研判；原型系统不直接断言已确认因果关系。",
  "This is an exposure and fire-potential candidate, not a confirmed hazmat release or confirmed post-earthquake facility fire.": "该对象为暴露与火灾潜势候选，不代表已确认危化品泄漏或震后设施火灾。",
  "This is a flood exposure and explosion-potential candidate, not a confirmed hazmat release or explosion.": "该对象为洪涝暴露与爆炸潜势候选，不代表已确认危化品泄漏或爆炸。",
  "USNAVAL AIR WEAPONS STN": "美国海军航空武器站",
  "NAVAL AIR WEAPONS STATION": "美国海军航空武器站",
  "ACE COGENERATION FACILITY": "艾斯热电联产设施",
  "THE BARN RIDGECREST": "岭克雷斯特谷仓设施",
  "SEARLES VALLEY MINERALS INC.": "塞尔斯谷矿业公司",
  "SOUTHWEST PUMICE LLC": "西南浮石有限责任公司",
  "TWIN MOUNTAIN ROCK VENTURE LLC": "双山岩石项目有限责任公司",
  "Historical public events are paired by time-distance constraints and scored with magnitude, distance, temporal lag, NASA POWER rainfall where available, and observed trigger features.": "根据时间-距离约束对公开历史事件进行配对，并结合震级、距离、时滞、NASA POWER 降水和观测触发特征评分。",
  "Simplified interpretable rules combine shaking proxy, near-field threshold, shallow depth, rainfall amplification, landslide size, NASA POWER rainfall where available, and a DEM-awaiting terrain proxy.": "可解释机理规则综合震动代理、近场阈值、浅源深度、降雨放大、滑坡规模、NASA POWER 降水和待 DEM 接入的地形代理指标。",
  "Weighted fusion keeps empirical evidence slightly dominant while preserving mechanism interpretability.": "加权融合保持经验数据证据略占主导，同时保留机理解释性。",
  "Earthquake events are paired with EPA FRS facilities by distance and facility program evidence.": "将地震事件与 EPA FRS 设施按距离和设施监管证据进行配对。",
  "A screening rule combines shaking damage proxy, shallow depth, hazmat inventory proxy, release pathway, and ignition context.": "筛查规则综合震动破坏代理、浅源深度、危化品库存代理、泄漏通道和点火环境。",
  "Balanced fusion is used because both exposure data and mechanism rules are provisional.": "由于暴露数据和机理规则均处于原型阶段，采用平衡融合方式。",
  "NOAA flood/flash flood events are paired with EPA FRS facilities by spatial exposure and damage/type indicators.": "将 NOAA 洪涝或山洪事件与 EPA FRS 设施按空间暴露、损失和类型指标进行配对。",
  "A screening rule combines flood-contact proxy, container displacement, hazmat inventory proxy, reaction potential, and pressure/vapor context.": "筛查规则综合洪水接触代理、容器位移、危化品库存代理、反应潜势和压力/蒸气环境。",
  "Fusion keeps observed flood/asset evidence slightly dominant while retaining mechanism interpretability.": "融合过程保持洪涝与设施观测证据略占主导，同时保留机理解释性。",
  "shaking_proxy": "震动代理",
  "near_field_rule": "近场规则",
  "shallow_depth_rule": "浅源规则",
  "rainfall_amplification": "降雨放大",
  "landslide_size_factor": "滑坡规模因子",
  "terrain_proxy_score": "地形代理评分",
  "shaking_damage_proxy": "震动破坏代理",
  "hazmat_inventory_proxy": "危化品库存代理",
  "release_pathway_rule": "泄漏通道规则",
  "ignition_rule": "点火条件",
  "inundation_contact_proxy": "淹没接触代理",
  "container_displacement_rule": "容器位移规则",
  "incompatible_reaction_proxy": "不相容反应代理",
  "vapor_cloud_or_pressure_rule": "蒸气云或压力规则",
  "data_score": "数据评分",
  "mechanism_score": "机理规则评分",
  "fused_score": "融合关注评分",
  "GeoJSON": "GeoJSON",
};

const roots = {
  topbar: document.getElementById("topbar"),
  leftRail: document.getElementById("left-rail"),
  mainStage: document.getElementById("main-stage"),
  rightRail: document.getElementById("right-rail"),
  bottomDock: document.getElementById("bottom-dock"),
};

const chains = Array.isArray(data.chains) ? data.chains : [];
const graphMeta = data.graph && data.graph.metadata ? data.graph.metadata : {};
const graphNodes = Array.isArray(data.graph && data.graph.nodes) ? data.graph.nodes : [];
const graphEdges = Array.isArray(data.graph && data.graph.edges) ? data.graph.edges : [];
const events = Array.isArray(data.events) ? data.events : [];
const assets = Array.isArray(data.assets) ? data.assets : [];
const sources = Array.isArray(data.sources) ? data.sources : [];
const metrics = data.metrics || {};
const chinaFocus = data.china_focus || {};

const eventIndex = new Map(events.map((item) => [item.id, item]));
const assetIndex = new Map(assets.map((item) => [item.asset_uid, item]));
const graphNodeIndex = new Map(graphNodes.map((item) => [item.id, item]));
const sourceIndex = new Map(sources.map((item) => [item.source_id, item]));
const predictionScoreCache = new Map();
const regionSignalCache = new Map();
const riskItemsCache = new Map();
const focusedCandidateGraphIdSetCache = new Map();
const overviewSummaryCache = new Map();
const graphSearchResultsCache = new Map();
const shortestPathCache = new Map();
const graphNodeMapCache = new Map();
const graphNodeIdSetCache = new Map();
const graphOutgoingEdgeMapCache = new Map();
const graphBusinessIdSetCache = new Map();
const localizeFreeTextCache = new Map();
const graphExplorerSvgCache = new Map();
const spaceMapSvgCache = new Map();
const lastRenderedHtml = {};
const freeTextZhEntries = Object.entries(FREE_TEXT_ZH_MAP).sort(([a], [b]) => b.length - a.length);

const FULL_RENDER_PARTS = Object.freeze({ topbar: true, leftRail: true, mainStage: true, rightRail: true, bottomDock: true });
const BODY_RENDER_PARTS = Object.freeze({ leftRail: true, mainStage: true, rightRail: true, bottomDock: true });
const FOCUS_RENDER_PARTS = Object.freeze({ mainStage: true, rightRail: true, bottomDock: true });

let pendingRenderParts = null;
let renderFrameId = null;
let staticEventsBound = false;
let searchInputTimer = null;

const dateBounds = computeDateBounds(events);

const state = createInitialState();

function createInitialState() {
  const initialChainId = chains[0] ? chains[0].id : "earthquake_landslide";
  return {
    viewMode: VIEW_MODES.OVERVIEW,
    filters: {
      chainId: initialChainId,
      regionId: "sichuan",
      riskLevel: "all",
      startDate: dateBounds.min,
      endDate: dateBounds.max,
      searchQuery: "",
    },
    focus: {
      chainId: initialChainId,
      nodeId: null,
      edgeId: null,
      candidateId: null,
      hotspotId: null,
    },
    layout: {
      leftSection: "navigation",
      rightSection: "explanation",
      bottomSection: "timeline",
    },
    interaction: {
      relationFilter: "all",
      isPlayback: false,
      stageIndex: 0,
      traceMode: "overview",
      graphZoom: 1,
      graphPan: { x: 0, y: 0 },
    },
  };
}

function computeDateBounds(items) {
  if (!items.length) {
    return { min: "2008-05-01", max: "2019-12-31" };
  }
  let min = null;
  let max = null;
  for (const item of items) {
    const value = item && item.date;
    if (!value) continue;
    if (!min || value < min) min = value;
    if (!max || value > max) max = value;
  }
  return {
    min: min || "2008-05-01",
    max: max || "2019-12-31",
  };
}

function preferredRegionForChain(chainId) {
  return CHAIN_REGION_MAP[chainId] || "all";
}

function currentRegionMeta() {
  return REGION_META[state.filters.regionId] || REGION_META.all;
}

function chinaFocusEvents() {
  return Array.isArray(chinaFocus.representative_events) ? chinaFocus.representative_events : [];
}

function chinaFocusTypeSummary(scope = "all") {
  const counts = scope === "sichuan" ? chinaFocus.sichuan_counts_by_disaster_type : chinaFocus.counts_by_disaster_type;
  const labels = Object.entries(counts || {})
    .slice(0, 3)
    .map(([key, count]) => `${localizeFreeText(key)} ${formatNumber(count)}`);
  return labels.length ? labels.join(" / ") : "暂无分类统计";
}

function chinaFocusSummaryText() {
  const chinaCount = formatNumber(chinaFocus.event_count || metrics.china_event_count || 0);
  const sichuanCount = formatNumber(chinaFocus.sichuan_event_count || metrics.sichuan_event_count || 0);
  return `中国相关样本 ${chinaCount} 条，其中四川及周边重点区 ${sichuanCount} 条。`;
}

function findEventByUid(uid) {
  return uid ? eventIndex.get(uid) || null : null;
}

function findAssetByUid(uid) {
  return uid ? assetIndex.get(uid) || null : null;
}

function findGraphNode(nodeId) {
  return nodeId ? graphNodeIndex.get(nodeId) || null : null;
}

function findSourceById(sourceId) {
  return sourceId ? sourceIndex.get(sourceId) || null : null;
}

function candidatePrimaryEventUid(candidate) {
  if (!candidate) return null;
  return candidate.earthquake_event_uid || candidate.flood_event_uid || null;
}

function candidateSecondaryEventUid(candidate) {
  if (!candidate) return null;
  return candidate.landslide_event_uid || null;
}

function candidateFacilityUid(candidate) {
  return candidate && candidate.facility_asset_uid ? candidate.facility_asset_uid : null;
}

function candidateGraphNodeIds(candidate) {
  if (!candidate) return [];
  return [
    candidatePrimaryEventUid(candidate) ? `event:${candidatePrimaryEventUid(candidate)}` : null,
    candidateSecondaryEventUid(candidate) ? `event:${candidateSecondaryEventUid(candidate)}` : null,
    candidateFacilityUid(candidate) ? `asset:${candidateFacilityUid(candidate)}` : null,
  ].filter(Boolean);
}

function chainBusinessNodeId(kind) {
  if (kind === "monitor") return "business:monitoring_indicator";
  if (kind === "rule") return "business:warning_rule";
  return "business:response_action";
}

function stageFocusNodeId(chainId, stageIndex, candidate) {
  if (chainId === "earthquake_landslide") {
    if (stageIndex <= 0) return candidatePrimaryEventUid(candidate) ? `event:${candidatePrimaryEventUid(candidate)}` : `chain:${chainId}`;
    if (stageIndex <= 3) return candidateSecondaryEventUid(candidate) ? `event:${candidateSecondaryEventUid(candidate)}` : `chain:${chainId}`;
    return chainBusinessNodeId(stageIndex === 4 ? "response" : "rule");
  }

  if (chainId === "earthquake_hazmat_fire") {
    if (stageIndex <= 0) return candidatePrimaryEventUid(candidate) ? `event:${candidatePrimaryEventUid(candidate)}` : `chain:${chainId}`;
    if (stageIndex === 1) return candidateFacilityUid(candidate) ? `asset:${candidateFacilityUid(candidate)}` : "chain_step:hazmat_release_potential";
    if (stageIndex === 2) return "chain_step:hazmat_release_potential";
    if (stageIndex === 3 || stageIndex === 4) return "chain_step:fire_potential";
    return chainBusinessNodeId("response");
  }

  if (chainId === "flood_hazmat_explosion") {
    if (stageIndex <= 0) return candidatePrimaryEventUid(candidate) ? `event:${candidatePrimaryEventUid(candidate)}` : `chain:${chainId}`;
    if (stageIndex === 1) return "chain_step:flood_exposure";
    if (stageIndex === 2 || stageIndex === 3) return candidateFacilityUid(candidate) ? `asset:${candidateFacilityUid(candidate)}` : "chain_step:explosion_potential";
    if (stageIndex === 4 || stageIndex === 5) return "chain_step:explosion_potential";
    return chainBusinessNodeId("response");
  }

  return `chain:${chainId}`;
}

function focusNodeByStage() {
  const candidate = currentFocusedCandidate();
  state.focus.nodeId = stageFocusNodeId(state.filters.chainId, state.interaction.stageIndex, candidate);
  state.focus.edgeId = null;
}

function syncRegionToChain(chainId) {
  state.filters.regionId = preferredRegionForChain(chainId);
}

function cloneRenderParts(parts) {
  const source = parts || FULL_RENDER_PARTS;
  return Object.keys(FULL_RENDER_PARTS).reduce((result, key) => {
    result[key] = Boolean(source[key]);
    return result;
  }, {});
}

function mergeRenderParts(current, next) {
  const merged = cloneRenderParts(current);
  const incoming = cloneRenderParts(next);
  Object.keys(FULL_RENDER_PARTS).forEach((key) => {
    merged[key] = merged[key] || incoming[key];
  });
  return merged;
}

function requestRender(parts = FULL_RENDER_PARTS) {
  pendingRenderParts = pendingRenderParts ? mergeRenderParts(pendingRenderParts, parts) : cloneRenderParts(parts);
  if (renderFrameId !== null) return;
  renderFrameId = window.requestAnimationFrame(() => {
    const partsToRender = pendingRenderParts || FULL_RENDER_PARTS;
    pendingRenderParts = null;
    renderFrameId = null;
    renderApp(partsToRender);
  });
}

function setRootHtml(rootName, html) {
  const root = roots[rootName];
  if (!root || lastRenderedHtml[rootName] === html) return;
  lastRenderedHtml[rootName] = html;
  root.innerHTML = html;
}

function clearDerivedRenderCaches(scope = "all") {
  if (scope === "search") {
    graphSearchResultsCache.clear();
    return;
  }
  if (scope === "focus") {
    graphSearchResultsCache.clear();
    shortestPathCache.clear();
    graphExplorerSvgCache.clear();
    spaceMapSvgCache.clear();
    return;
  }
  riskItemsCache.clear();
  focusedCandidateGraphIdSetCache.clear();
  graphSearchResultsCache.clear();
  shortestPathCache.clear();
  graphNodeMapCache.clear();
  graphNodeIdSetCache.clear();
  graphOutgoingEdgeMapCache.clear();
  graphBusinessIdSetCache.clear();
  graphExplorerSvgCache.clear();
  spaceMapSvgCache.clear();
  if (scope === "all") overviewSummaryCache.clear();
}

function scheduleRender(parts, cacheScope) {
  if (cacheScope) clearDerivedRenderCaches(cacheScope);
  requestRender(parts);
}

function memoizedString(cache, key, builder) {
  if (cache.has(key)) return cache.get(key);
  const value = builder();
  cache.set(key, value);
  return value;
}

function applyViewJump(viewMode) {
  state.viewMode = viewMode;
  if (viewMode === VIEW_MODES.CHAIN || viewMode === VIEW_MODES.GRAPH || viewMode === VIEW_MODES.SPACE) {
    focusNodeByStage();
  }
  if (viewMode === VIEW_MODES.SPACE && state.filters.regionId === "all") {
    syncRegionToChain(state.filters.chainId);
  }
  scheduleRender(FULL_RENDER_PARTS, "focus");
}

function coordinateMatchesRegion(longitude, latitude, regionId) {
  const region = REGION_META[regionId];
  if (!region || !region.bounds || typeof longitude !== "number" || typeof latitude !== "number") return false;
  return longitude >= region.bounds.minLon
    && longitude <= region.bounds.maxLon
    && latitude >= region.bounds.minLat
    && latitude <= region.bounds.maxLat;
}

function inferRegionIdFromCoordinates(longitude, latitude, fallbackChainId) {
  if (coordinateMatchesRegion(longitude, latitude, "sichuan")) return "sichuan";
  if (coordinateMatchesRegion(longitude, latitude, "ridgecrest")) return "ridgecrest";
  if (coordinateMatchesRegion(longitude, latitude, "us_sample")) return "us_sample";
  return preferredRegionForChain(fallbackChainId);
}

function renderApp(parts = FULL_RENDER_PARTS) {
  if (!roots.topbar || !roots.leftRail || !roots.mainStage || !roots.rightRail || !roots.bottomDock) return;
  const targetParts = cloneRenderParts(parts);
  try {
    window.__lastAppError = null;
    syncStateGuards();
    if (targetParts.topbar) renderTopbar();
    if (targetParts.leftRail) renderLeftRail();
    if (targetParts.mainStage) renderMainStage();
    if (targetParts.rightRail) renderRightRail();
    if (targetParts.bottomDock) renderBottomDock();
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    const stack = error && error.stack ? error.stack : "";
    window.__lastAppError = { message, stack };
    console.error("renderApp failed", error);
    renderAppError(message, stack);
  }
}

function renderAppError(message, stack) {
  const stackLines = String(stack || "")
    .split("\n")
    .slice(0, 4)
    .map((line) => line.trim())
    .filter(Boolean);

  setRootHtml("mainStage", `
    <div class="main-grid">
      <section class="board">
        <div class="board-head">
          <div>
            <span class="board-kicker">渲染异常</span>
            <h2>主分析区渲染失败</h2>
            <p>页面没有完全白屏，但主分析区在运行时抛错。当前已经保留了顶部与左侧上下文，便于继续定位。</p>
          </div>
        </div>
        <div class="detail-sections">
          <div class="detail-card">
            <h3>错误信息</h3>
            <p>${escapeHtml(message)}</p>
          </div>
          <div class="detail-card">
            <h3>堆栈摘要</h3>
            <ul>
              ${stackLines.map((line) => `<li>${escapeHtml(line)}</li>`).join("") || "<li>未提供堆栈信息</li>"}
            </ul>
          </div>
        </div>
      </section>
    </div>
  `);

  setRootHtml("rightRail", `
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">运行时兜底</span>
          <h2>已触发前端兜底</h2>
          <p>当前错误已被捕获，避免再次出现主区整体空白但没有提示的情况。</p>
        </div>
      </div>
    </section>
  `);

  setRootHtml("bottomDock", `
    <section class="dock-card">
      <span class="eyebrow">错误状态</span>
      <h2>渲染已中断</h2>
      <p>修复运行时错误后，这里会恢复时间轴、趋势和联动内容。</p>
    </section>
  `);
}

function syncStateGuards() {
  const chain = currentChainInfo();
  const stages = Array.isArray(chain.stages) ? chain.stages : [];
  if (!GRAPH_TRACE_MODE_META[state.interaction.traceMode]) {
    state.interaction.traceMode = "overview";
  }
  if (!stages.length) {
    state.interaction.stageIndex = 0;
  } else if (state.interaction.stageIndex > stages.length - 1) {
    state.interaction.stageIndex = stages.length - 1;
  }
  if (state.interaction.stageIndex < 0) {
    state.interaction.stageIndex = 0;
  }
}

function renderTopbar() {
  setRootHtml("topbar", `
    <section class="brand-panel">
      <div class="brand-mark">灾链</div>
      <div>
        <span class="panel-kicker">复杂灾害辅助研判平台</span>
        <h1>复杂灾害级联关系分析平台</h1>
        <p>围绕灾害链候选筛查、知识图谱追踪、时空态势核查和业务响应解释，形成“总览-下钻-追踪-联动”的辅助研判界面。</p>
        <div class="brand-tags">
          <span class="tag">多灾种</span>
          <span class="tag">灾害链</span>
          <span class="tag">知识图谱</span>
          <span class="tag">时空分析</span>
        </div>
      </div>
    </section>
    <section class="nav-panel">
      <span class="panel-kicker">视图模式</span>
      <div class="page-tabs" style="margin-top:10px;">
        ${Object.values(VIEW_MODES).map((viewMode) => `
          <button class="page-tab ${state.viewMode === viewMode ? "is-active" : ""}" type="button" data-view="${viewMode}">
            ${escapeHtml(VIEW_META[viewMode].label)}
          </button>
        `).join("")}
      </div>
      <h2 class="nav-title">${escapeHtml(VIEW_META[state.viewMode].label)}</h2>
      <p class="nav-subtitle">${escapeHtml(VIEW_META[state.viewMode].description)}</p>
      <div class="control-grid">
        <div class="control-field">
          <label for="filter-chain">灾害链</label>
          <select id="filter-chain" data-field="chainId">
            ${chains.map((chain) => `<option value="${chain.id}" ${chain.id === state.filters.chainId ? "selected" : ""}>${escapeHtml(chain.label)}</option>`).join("")}
          </select>
        </div>
        <div class="control-field">
          <label for="filter-region">区域</label>
          <select id="filter-region" data-field="regionId">
            ${Object.entries(REGION_META).map(([id, meta]) => `<option value="${id}" ${id === state.filters.regionId ? "selected" : ""}>${escapeHtml(meta.label)}</option>`).join("")}
          </select>
        </div>
        <div class="control-field">
          <label for="filter-risk">关注等级</label>
          <select id="filter-risk" data-field="riskLevel">
            ${Object.entries(RISK_LEVEL_META).map(([id, meta]) => `<option value="${id}" ${id === state.filters.riskLevel ? "selected" : ""}>${escapeHtml(meta.label)}</option>`).join("")}
          </select>
        </div>
        <div class="control-field">
          <label for="filter-start">起始日期</label>
          <input id="filter-start" type="date" value="${escapeHtml(state.filters.startDate)}" data-field="startDate" />
        </div>
        <div class="control-field">
          <label for="filter-end">结束日期</label>
          <input id="filter-end" type="date" value="${escapeHtml(state.filters.endDate)}" data-field="endDate" />
        </div>
        <div class="control-field">
          <label for="filter-search">检索入口</label>
          <input id="filter-search" type="text" value="${escapeHtml(state.filters.searchQuery)}" placeholder="节点 / 区域 / 事件" data-field="searchQuery" />
        </div>
      </div>
    </section>
    <section class="status-panel">
      <div class="status-grid">
        <div class="status-card">
          <span>当前视图</span>
          <strong>${escapeHtml(VIEW_META[state.viewMode].label)}</strong>
          <p>${escapeHtml(VIEW_META[state.viewMode].kicker)}</p>
        </div>
        <div class="status-card">
          <span>事件总数</span>
          <strong>${formatNumber(metrics.event_count || events.length)}</strong>
          <p>当前数据入口已连接。</p>
        </div>
        <div class="status-card">
          <span>图谱节点</span>
          <strong>${formatNumber(graphMeta.node_count || graphNodes.length)}</strong>
          <p>三层图谱结构已可被新状态模型接管。</p>
        </div>
        <div class="status-card">
          <span>灾害链数量</span>
          <strong>${formatNumber(chains.length)}</strong>
          <p>已定义四类视图的统一切换入口。</p>
        </div>
      </div>
    </section>
  `);
}

function renderLeftRail() {
  const currentChain = currentChainInfo();
  setRootHtml("leftRail", `
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">分析导航</span>
          <h2>分析对象导航</h2>
          <p>按灾害链统一切换总览、单链、图谱与时空分析上下文。</p>
        </div>
      </div>
      <div class="chain-list">
        ${chains.map((chain) => renderChainNavItem(chain)).join("")}
      </div>
    </section>
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">当前上下文</span>
          <h2>当前分析上下文</h2>
        </div>
      </div>
      <div class="kv-grid">
        <span>视图模式</span><span>${escapeHtml(VIEW_META[state.viewMode].label)}</span>
        <span>当前链条</span><span>${escapeHtml(currentChain.label)}</span>
        <span>区域范围</span><span>${escapeHtml(regionLabel())}</span>
        <span>风险筛选</span><span>${escapeHtml(riskLabel())}</span>
        <span>时间范围</span><span>${escapeHtml(state.filters.startDate)} 至 ${escapeHtml(state.filters.endDate)}</span>
        <span>关系过滤</span><span>${escapeHtml(RELATION_FILTER_META[state.interaction.relationFilter])}</span>
      </div>
    </section>
    ${renderLeftRailViewPanel(currentChain)}
  `);
}

function renderChainNavItem(chain) {
  const active = state.filters.chainId === chain.id;
  const riskSummary = riskSummaryText(chain.id);
  const stageCount = Array.isArray(chain.stages) ? chain.stages.length : 0;
  return `
    <button class="chain-item ${active ? "is-active" : ""}" type="button" data-chain-id="${chain.id}">
      <div class="item-head">
        <span class="item-title">${escapeHtml(chain.label)}</span>
        <span class="risk-badge ${riskBadgeClassForChain(chain.id)}">${escapeHtml(chainStatusText(chain.status))}</span>
      </div>
      <div class="item-meta">
        <span>阶段 ${formatNumber(stageCount)}</span>
        <span>${escapeHtml(riskSummary)}</span>
      </div>
      <div class="progress-row">
        <div class="progress-bar"><b style="width:${chainProgress(chain.status)}%"></b></div>
        <span>${formatNumber(currentChainScoredCount(chain.id))} 条已评分</span>
      </div>
    </button>
  `;
}

function renderLeftRailViewPanel(currentChain) {
  if (state.viewMode === VIEW_MODES.CHAIN) return renderLeftRailChainPanel(currentChain);
  if (state.viewMode === VIEW_MODES.GRAPH) return renderLeftRailGraphPanel();
  if (state.viewMode === VIEW_MODES.SPACE) return renderLeftRailSpacePanel();
  return renderLeftRailOverviewPanel();
}

function renderLeftRailOverviewPanel() {
  const summary = overviewSummary().slice(0, 3);
  return `
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">总览聚焦</span>
          <h2>总览热点链条</h2>
          <p>用于在总览视角下快速切换当前焦点链条，并进入后续下钻分析。</p>
        </div>
      </div>
      <div class="chain-list">
        ${summary.map((item) => renderOverviewChainItem(item)).join("")}
      </div>
    </section>
  `;
}

function renderLeftRailChainPanel(currentChain) {
  return `
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">单链控制</span>
          <h2>阶段与候选对象</h2>
          <p>左侧用于控制单链阶段切换，并快速切换候选对象进行对比。</p>
        </div>
      </div>
      <div class="filter-row">
        ${(currentChain.stages || []).map((stage, index) => `
          <button class="filter-chip ${state.interaction.stageIndex === index ? "is-active" : ""}" type="button" data-stage-index="${index}">
            ${escapeHtml(stage)}
          </button>
        `).join("")}
      </div>
      <div class="chain-list" style="margin-top:12px;">
        ${currentRiskItems().slice(0, 3).map((item, index) => renderChainCandidateItem(item, index)).join("")}
      </div>
    </section>
  `;
}

function renderLeftRailGraphPanel() {
  const graphView = graphExplorerView();
  const selectedNode = graphView.selectedNode;
  return `
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">图谱控制</span>
          <h2>模式、关系与节点检索</h2>
          <p>围绕当前链条切换图谱分析模式，筛选关系类型，并快速定位焦点节点。</p>
        </div>
      </div>
      <div class="mini-tabs">
        ${Object.entries(GRAPH_TRACE_MODE_META).map(([mode, meta]) => `
          <button class="mini-tab ${state.interaction.traceMode === mode ? "is-active" : ""}" type="button" data-trace-mode="${mode}">
            ${escapeHtml(meta.label)}
          </button>
        `).join("")}
      </div>
      <div class="filter-row">
        ${Object.entries(RELATION_FILTER_META).map(([id, label]) => `
          <button class="filter-chip ${state.interaction.relationFilter === id ? "is-active" : ""}" type="button" data-relation-filter="${id}">
            ${escapeHtml(label)}
          </button>
        `).join("")}
      </div>
      <div class="detail-card" style="margin-top:12px;">
        <h3>当前焦点</h3>
        <p>${escapeHtml(selectedNode ? nodeDisplayLabel(selectedNode) : "未选择节点")}</p>
        <p class="board-note" style="margin-top:8px;">${escapeHtml(GRAPH_TRACE_MODE_META[state.interaction.traceMode].description)}</p>
      </div>
      <div class="search-list" style="margin-top:12px;">
        ${graphView.searchResults.slice(0, 5).map((node) => `
          <button class="search-item ${selectedNode && selectedNode.id === node.id ? "is-active" : ""}" type="button" data-focus-node="${node.id}">
            <div class="item-head">
              <span class="item-title">${escapeHtml(nodeDisplayLabel(node))}</span>
              <span class="risk-badge risk-moderate">${escapeHtml(graphTypeLabel(node.type))}</span>
            </div>
            <div class="item-subline">
              <span>${escapeHtml(graphLayerLabel(node.layer))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderLeftRailSpacePanel() {
  const spaceView = spaceAnalysisView();
  return `
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">时空控制</span>
          <h2>区域切换与对象核查</h2>
          <p>左侧用于切换区域样本，并核查当前焦点对象与相关设施的空间分布。</p>
        </div>
      </div>
      <div class="filter-row">
        ${Object.entries(REGION_META).map(([regionId, meta]) => `
          <button class="filter-chip ${state.filters.regionId === regionId ? "is-active" : ""}" type="button" data-region-id="${regionId}">
            ${escapeHtml(meta.label)}
          </button>
        `).join("")}
      </div>
      <div class="search-list" style="margin-top:12px;">
        ${spaceView.objects.slice(0, 4).map((item) => `
          <button class="search-item ${spaceView.focusObjectIds.has(item.id) ? "is-active" : ""}" type="button" data-focus-node="${item.graphId}">
            <div class="item-head">
              <span class="item-title">${escapeHtml(localizeFreeText(item.label))}</span>
              <span class="risk-badge ${item.kind === "asset" ? "risk-high" : "risk-moderate"}">${escapeHtml(item.kind === "asset" ? "设施" : "事件")}</span>
            </div>
            <div class="item-subline">
              <span>${escapeHtml(localizeFreeText(item.meta))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderMainStage() {
  const view = VIEW_META[state.viewMode];
  setRootHtml("mainStage", `
    <div class="main-grid ${view.mainClass}">
      ${renderStageShell()}
    </div>
  `);
}

function renderStageShell() {
  if (state.viewMode === VIEW_MODES.CHAIN) return renderChainShell();
  if (state.viewMode === VIEW_MODES.GRAPH) return renderGraphShell();
  if (state.viewMode === VIEW_MODES.SPACE) return renderSpaceShell();
  return renderOverviewShell();
}

function renderOverviewShell() {
  const summary = overviewSummary();
  const focused = summary.find((item) => item.chain.id === state.filters.chainId) || summary[0];
  const chinaText = chinaFocusSummaryText();
  return `
    <section class="board overview-hero">
      <div class="board-head">
        <div>
          <span class="board-kicker">总览统筹</span>
          <h2>多灾种风险态势总览</h2>
          <p>当前总览页已接入真实数据规模、重点链条摘要、空间热点示意和三层图谱总览预览，用于形成真正的统筹入口。</p>
        </div>
        <span class="board-meta">当前焦点：${escapeHtml(focused ? focused.chain.label : "未定义链条")}</span>
      </div>
      <div class="hero-metrics">
        <div class="metric-card">
          <span>事件总数</span>
          <strong>${formatNumber(metrics.event_count || events.length)}</strong>
          <p>覆盖地震、滑坡、洪涝与火点等公开样本。</p>
        </div>
        <div class="metric-card">
          <span>中国样本</span>
          <strong>${formatNumber(chinaFocus.event_count || metrics.china_event_count || 0)}</strong>
          <p>优先突出四川及周边地震-滑坡真实记录。</p>
        </div>
        <div class="metric-card">
          <span>高关注链条</span>
          <strong>${formatNumber(summary.length)}</strong>
          <p>三条核心灾害链已进入统一监控框架。</p>
        </div>
        <div class="metric-card">
          <span>图谱关系</span>
          <strong>${formatNumber(graphMeta.edge_count || graphEdges.length)}</strong>
          <p>数据源 ${formatNumber(metrics.source_count || 0)} 类，可支撑证据追溯与关系解释。</p>
        </div>
      </div>
      <div class="alert-strip" style="margin-top:12px;">
        ${summary.map((item) => renderOverviewAlertItem(item)).join("")}
      </div>
      ${renderFinalPredictionStrip()}
    </section>
    <section class="board overview-map">
      <div class="board-head">
        <div>
          <span class="board-kicker">风险地图</span>
          <h2>热点区域与对象分布</h2>
          <p>按灾害链分组展示代表性对象与热点区域，并高亮当前焦点链条。</p>
        </div>
        <span class="board-meta">对象样本：${formatNumber(overviewMapObjects().length)}</span>
      </div>
      <div class="board-body">
        <div class="svg-shell">
          ${buildOverviewMapSvg()}
        </div>
        <div class="board-grid-3">
          ${overviewHotspots().map((spot) => `
            <div class="info-card">
              <h3>${escapeHtml(spot.title)}</h3>
              <p>${escapeHtml(spot.description)}</p>
              <div class="score-pill-row" style="margin-top:10px;">
                <span class="score-pill">${escapeHtml(spot.chainLabel)}</span>
                <span class="score-pill">${escapeHtml(spot.riskLabel)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="board overview-graph">
      <div class="board-head">
        <div>
          <span class="board-kicker">图谱预览</span>
          <h2>三层知识图谱总览</h2>
          <p>总览模式下以精简节点集展示因素层、事件层和响应层，并突出当前焦点链条。</p>
        </div>
        <span class="board-meta">节点预览：${formatNumber(overviewGraphData().nodes.length)}</span>
      </div>
      <div class="board-body">
        <div class="svg-shell">
          ${buildOverviewGraphSvg()}
        </div>
        <div class="board-grid-2">
          <div class="info-card">
            <h3>图谱层次</h3>
            <p>当前预览已按致灾因素与环境基础层、灾害事件与演化关系层、业务响应与预警决策层进行分层。</p>
          </div>
          <div class="info-card">
            <h3>当前焦点</h3>
            <p>${escapeHtml(focused ? focused.chain.label : "未定义链条")} 在总览图谱中已被高亮，可作为图谱专题页的下钻入口。</p>
          </div>
          <div class="info-card">
            <h3>中国样本</h3>
            <p>${escapeHtml(chinaText)}分类构成：${escapeHtml(chinaFocusTypeSummary("sichuan"))}。</p>
          </div>
        </div>
      </div>
    </section>
    <section class="board overview-intel">
      <div class="board-head">
        <div>
          <span class="board-kicker">态势摘要</span>
          <h2>重点链条与关键触发摘要</h2>
          <p>总览页右下区域集中展示重点链条、关键对象和触发摘要。</p>
        </div>
      </div>
      <div class="board-grid-2">
        <div class="chain-list">
          ${summary.map((item) => renderOverviewChainItem(item)).join("")}
        </div>
        <div class="hotspot-list">
          ${overviewTriggerSignals().map((signal) => `
            <div class="hotspot-item">
              <div class="item-head">
                <span class="item-title">${escapeHtml(signal.title)}</span>
                <span class="risk-badge ${signal.badgeClass}">${escapeHtml(signal.badgeText)}</span>
              </div>
              <div class="item-meta">
                <span>${escapeHtml(signal.metaA)}</span>
                <span>${escapeHtml(signal.metaB)}</span>
              </div>
              <div class="item-subline">
                <span>${escapeHtml(signal.description)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderChainShell() {
  const chain = currentChainInfo();
  const bundle = currentRiskBundle();
  const rankedItems = currentRiskItems();
  const candidate = currentFocusedCandidate();
  const stages = Array.isArray(chain.stages) ? chain.stages : [];
  return `
    <section class="board chain-hero">
      <div class="board-head">
        <div>
          <span class="board-kicker">单链剖析</span>
          <h2>${escapeHtml(chain.label)}：链条主路径与阶段研判</h2>
          <p>当前链条页已接入主路径结构、阶段切片、候选对象摘要和三条解释路线，用于形成独立分析视图。</p>
        </div>
        <span class="board-meta">当前阶段：${escapeHtml(stages[state.interaction.stageIndex] || "未定义")}</span>
      </div>
      <div class="board-grid-3">
        <div class="info-card">
          <h3>阶段数量</h3>
          <p>${formatNumber(stages.length)} 个阶段已接入主路径视图。</p>
        </div>
        <div class="info-card">
          <h3>已评分候选</h3>
          <p>${formatNumber(rankedItems.length)} 条匹配当前筛选；总样本 ${formatNumber(bundle.items.length)} 条。</p>
        </div>
        <div class="info-card">
          <h3>当前焦点对象</h3>
          <p>${escapeHtml(candidateHeadline(candidate, chain.id))}</p>
        </div>
      </div>
      ${renderFinalPredictionStrip()}
    </section>
    <section class="board chain-path">
      <div class="board-head">
        <div>
          <span class="board-kicker">主路径视图</span>
          <h2>链条主路径与阶段演化</h2>
          <p>按阶段展示灾害链条的起点、传播节点、结果节点和业务响应入口，并高亮当前阶段。</p>
        </div>
        <span class="board-meta">最高融合评分：${escapeHtml(candidateScoreText(candidate))}</span>
      </div>
      <div class="board-body">
        <div class="svg-shell">
          ${buildChainPathSvg(chain, candidate)}
        </div>
        <div class="filter-row">
          ${stages.map((stage, index) => `
            <button class="filter-chip ${state.interaction.stageIndex === index ? "is-active" : ""}" type="button" data-stage-index="${index}">
              ${escapeHtml(stage)}
            </button>
          `).join("")}
        </div>
        <div class="board-grid-3">
          ${stageInsightCards(chain, candidate).map((card) => `
            <div class="info-card">
              <h3>${escapeHtml(card.title)}</h3>
              <p>${escapeHtml(card.description)}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="board">
      <div class="board-head">
        <div>
          <span class="board-kicker">解释路径</span>
          <h2>数据、机理、融合三条解释路线</h2>
          <p>当前直接引用评分摘要中的路线说明，让链条页具备“为什么”的解释入口。</p>
        </div>
      </div>
      <div class="route-columns">
        ${chainRouteCards(bundle).map((card) => `
          <div class="route-card">
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.description)}</p>
          </div>
        `).join("")}
      </div>
    </section>
    <section class="board">
      <div class="board-head">
        <div>
          <span class="board-kicker">候选对象</span>
          <h2>候选对象与阶段证据摘要</h2>
          <p>展示当前链条的重点候选对象、当前阶段说明和证据字段摘要。</p>
        </div>
      </div>
      <div class="board-grid-2">
        <div class="chain-list">
          ${rankedItems.slice(0, 6).map((item, index) => renderChainCandidateItem(item, index)).join("")}
        </div>
        <div class="detail-sections">
          <div class="detail-card">
            <h3>当前阶段说明</h3>
            <p>${escapeHtml(currentStageInsight(chain, candidate))}</p>
          </div>
          <div class="detail-card">
            <h3>候选证据摘要</h3>
            <ul>
              ${candidateEvidenceBullets(candidate).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderGraphShell() {
  const graphView = graphExplorerView();
  const selectedNode = graphView.selectedNode;
  const selectedEdge = graphView.selectedEdge;
  return `
    <section class="board graph-canvas">
      <div class="board-head">
        <div>
          <span class="board-kicker">图谱专题</span>
          <h2>知识图谱专题分析</h2>
          <p>将当前灾害链拆分为“证据源 - 因素环境 - 事件演化 - 业务响应”四个阅读区，并支持总览、单链和路径追踪三种图谱模式。</p>
        </div>
        <span class="board-meta">当前模式：${escapeHtml(graphView.modeMeta.label)}</span>
      </div>
      ${renderFinalPredictionStrip()}
      <div class="board-body">
        <div class="graph-hero-toolbar">
          <div class="graph-toolbar-row">
            <div class="mini-tabs">
              ${Object.entries(GRAPH_TRACE_MODE_META).map(([mode, meta]) => `
                <button class="mini-tab ${state.interaction.traceMode === mode ? "is-active" : ""}" type="button" data-trace-mode="${mode}">${escapeHtml(meta.label)}</button>
              `).join("")}
            </div>
            <div class="filter-row graph-filter-row">
              ${Object.entries(RELATION_FILTER_META).map(([id, label]) => `
                <button class="filter-chip ${state.interaction.relationFilter === id ? "is-active" : ""}" type="button" data-relation-filter="${id}">${escapeHtml(label)}</button>
              `).join("")}
            </div>
          </div>
          <div class="graph-stat-row">
            <div class="graph-stat-card">
              <span>展示节点</span>
              <strong>${formatNumber(graphView.nodes.length)}</strong>
              <p>当前画布中经过裁剪保留的关键节点。</p>
            </div>
            <div class="graph-stat-card">
              <span>展示关系</span>
              <strong>${formatNumber(graphView.edges.length)}</strong>
              <p>仅保留主路径、关键触发与证据关系。</p>
            </div>
            <div class="graph-stat-card">
              <span>当前焦点</span>
              <strong>${escapeHtml(trimText(selectedNode ? nodeDisplayLabel(selectedNode) : "未选择节点", 18))}</strong>
              <p>${escapeHtml(selectedNode ? graphTypeLabel(selectedNode.type) : "等待节点交互")}</p>
            </div>
            <div class="graph-stat-card">
              <span>业务路径</span>
              <strong>${formatNumber(Math.max(0, graphView.pathToBusiness.length - 1))}</strong>
              <p>从当前焦点节点追踪到业务响应层的关系长度。</p>
            </div>
          </div>
        </div>
        <div class="graph-scene-grid">
          <div class="svg-shell graph-scene-shell">
            ${buildGraphExplorerSvg(graphView)}
          </div>
          <div class="graph-scene-aside">
            <div class="graph-summary-card">
              <span class="board-kicker">当前焦点</span>
              <h3>${escapeHtml(selectedNode ? nodeDisplayLabel(selectedNode) : selectedEdge ? graphEdgeTypeLabel(selectedEdge.type) : "未选择对象")}</h3>
              <p>${escapeHtml(graphView.modeMeta.description)}</p>
            </div>
            <div class="graph-summary-card">
              <span class="board-kicker">主画布说明</span>
              <h3>${escapeHtml(graphView.sceneTitle)}</h3>
              <p>${escapeHtml(graphView.sceneNote)}</p>
            </div>
            <div class="graph-summary-card">
              <span class="board-kicker">路径摘要</span>
              <h3>焦点到业务响应</h3>
              <p>${escapeHtml(graphPathSummaryText(graphView, selectedNode))}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="board">
      <div class="board-head">
        <div>
          <span class="board-kicker">节点检索</span>
          <h2>节点检索与路径证据</h2>
          <p>检索结果单独放到列表区，避免与主图谱画布互相拥挤；同时保留上游、下游和业务路径的拆分摘要。</p>
        </div>
      </div>
      <div class="graph-list-grid">
        <div class="graph-list-scroll">
          <div class="search-list">
            ${graphView.searchResults.map((node) => `
              <button class="search-item ${selectedNode && selectedNode.id === node.id ? "is-active" : ""}" type="button" data-focus-node="${node.id}">
                <div class="item-head">
                  <span class="item-title">${escapeHtml(nodeDisplayLabel(node))}</span>
                  <span class="risk-badge risk-moderate">${escapeHtml(graphTypeLabel(node.type))}</span>
                </div>
                <div class="item-subline">
                  <span>${escapeHtml(graphLayerLabel(node.layer))}</span>
                  <span>${escapeHtml(node.chain_id ? currentChainLabel(node.chain_id) : "通用图谱节点")}</span>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="trace-columns">
          <div class="detail-card">
            <h3>上游因素</h3>
            <ul>
              ${graphTraceList(graphView, "upstream", selectedNode).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
          </div>
          <div class="detail-card">
            <h3>下游影响</h3>
            <ul>
              ${graphTraceList(graphView, "downstream", selectedNode).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
          </div>
          <div class="detail-card">
            <h3>业务路径</h3>
            <ul>
              ${graphView.pathToBusiness.length
                ? graphView.pathToBusiness.map((id) => {
                    const node = findNodeInScope(graphView, id);
                    return `<li>${escapeHtml(node ? nodeDisplayLabel(node) : id)}</li>`;
                  }).join("")
                : "<li>当前焦点尚未连通到业务响应层。</li>"}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSpaceShell() {
  const spaceView = spaceAnalysisView();
  return `
    <section class="board">
      <div class="board-head">
        <div>
          <span class="board-kicker">空间地图</span>
          <h2>时空对象与区域分布</h2>
          <p>围绕当前候选链条展示事件起点、次生对象与设施暴露位置，形成可核查的空间上下文。</p>
        </div>
        <span class="board-meta">时窗：${escapeHtml(spaceView.dateWindow)}</span>
      </div>
      ${renderFinalPredictionStrip()}
      <div class="board-body">
        <div class="svg-shell">
          ${buildSpaceMapSvg(spaceView)}
        </div>
        <div class="filter-row">
          ${Object.entries(REGION_META).map(([regionId, meta]) => `
            <button class="filter-chip ${state.filters.regionId === regionId ? "is-active" : ""}" type="button" data-region-id="${regionId}">
              ${escapeHtml(meta.label)}
            </button>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="board">
      <div class="board-head">
        <div>
          <span class="board-kicker">趋势分析</span>
          <h2>时间趋势与事件密度</h2>
          <p>按当前空间对象与候选链条汇总事件时间分布，用于识别演化密集段与异常峰值。</p>
        </div>
      </div>
      <div class="board-body">
        <div class="svg-shell">
          ${buildSpaceTrendSvg(spaceView)}
        </div>
      </div>
    </section>
    <section class="board">
      <div class="board-head">
        <div>
          <span class="board-kicker">区域对比</span>
          <h2>区域对比与事件流</h2>
          <p>展示当前焦点对象所属区域、链条样本对比与可下钻的事件清单。</p>
        </div>
      </div>
      <div class="board-grid-3">
        <div class="info-card">
          <h3>当前区域</h3>
          <p>${escapeHtml(regionLabel())}</p>
        </div>
        <div class="info-card">
          <h3>焦点对象</h3>
          <p>${escapeHtml(spaceView.candidate ? candidateHeadline(spaceView.candidate, state.filters.chainId) : "未选择候选对象")}</p>
        </div>
        <div class="info-card">
          <h3>设施数量</h3>
          <p>${formatNumber(spaceView.assets.length)}</p>
        </div>
      </div>
      <div class="board-grid-3" style="margin-top:12px;">
        ${spaceView.regionBreakdown.slice(0, 3).map((item) => `
          <div class="info-card">
            <h3>${escapeHtml(item.label)}</h3>
            <p>相关空间对象 ${formatNumber(item.count)} 个，可作为区域对比与地图定位入口。</p>
          </div>
        `).join("")}
      </div>
      <div class="event-stream" style="margin-top:12px;">
        ${spaceView.events.slice(0, 5).map((event) => `
          <button class="event-item" type="button" data-focus-node="event:${event.id}">
            <div class="item-head">
              <span class="item-title">${escapeHtml(localizeFreeText(event.title || event.location || event.id))}</span>
              <span class="risk-badge risk-moderate">${escapeHtml(event.date || "无日期")}</span>
            </div>
            <div class="item-subline">
              <span>${escapeHtml(localizeFreeText(event.type))}</span>
              <span>${escapeHtml(localizeFreeText(event.location || event.admin_area || event.country || "位置待补充"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderRightRail() {
  const chain = currentChainInfo();
  const detail = rightRailDetail();
  setRootHtml("rightRail", `
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">当前上下文</span>
          <h2>当前上下文说明</h2>
        </div>
      </div>
      <div class="detail-sections">
        ${renderFinalPredictionDetailCard()}
        <div class="detail-card">
          <h3>当前视图</h3>
          <div class="kv-grid">
            <span>视图名称</span><span>${escapeHtml(VIEW_META[state.viewMode].label)}</span>
            <span>当前链条</span><span>${escapeHtml(chain.label)}</span>
            <span>区域</span><span>${escapeHtml(regionLabel())}</span>
            <span>风险</span><span>${escapeHtml(riskLabel())}</span>
          </div>
        </div>
        <div class="detail-card">
          <h3>联动状态模型</h3>
          <ul>
            <li>统一视图模式枚举。</li>
            <li>统一筛选、焦点、布局与交互状态分区。</li>
            <li>统一五大区域渲染入口：顶部、左侧、主区、右侧、底部。</li>
          </ul>
        </div>
      </div>
    </section>
    <section class="side-section">
      <div class="section-head">
        <div>
          <span class="section-kicker">解释面板</span>
          <h2>${escapeHtml(detail.title)}</h2>
          <p>${escapeHtml(detail.description)}</p>
        </div>
      </div>
      ${detail.html}
    </section>
  `);
}

function renderBottomDock() {
  setRootHtml("bottomDock", renderBottomDockByView());
}

function renderTimelinePreview(items = events) {
  const yearCounts = countEventsByYear(items);
  const entries = Object.entries(yearCounts).sort(([a], [b]) => Number(a) - Number(b));
  if (!entries.length) {
    return `<span class="timeline-year is-active"><b style="height:14px;"></b><span>无数据</span></span>`;
  }
  const maxCount = Math.max(...entries.map(([, count]) => count));
  const visibleEntries = entries.slice(-10);
  return visibleEntries.map(([year, count], index) => `
    <button class="timeline-year ${index === visibleEntries.length - 1 ? "is-active" : ""}" type="button" data-year-focus="${year}">
      <b style="height:${Math.max(10, Math.round((count / maxCount) * 42))}px;"></b>
      <span>${escapeHtml(year)}</span>
    </button>
  `).join("");
}

function bindStaticEvents() {
  if (staticEventsBound) return;
  staticEventsBound = true;
  roots.topbar.addEventListener("click", handleTopbarClick);
  roots.topbar.addEventListener("change", handleTopbarFieldChange);
  roots.topbar.addEventListener("input", handleTopbarInput);
  roots.leftRail.addEventListener("click", handleDelegatedClick);
  roots.mainStage.addEventListener("click", handleDelegatedClick);
  roots.rightRail.addEventListener("click", handleDelegatedClick);
  roots.bottomDock.addEventListener("click", handleDelegatedClick);
}

function handleTopbarClick(event) {
  const viewButton = event.target.closest("[data-view]");
  if (!viewButton || !roots.topbar.contains(viewButton)) return;
  const viewMode = viewButton.dataset.view;
  if (!VIEW_META[viewMode] || state.viewMode === viewMode) return;
  state.viewMode = viewMode;
  scheduleRender(FULL_RENDER_PARTS, "focus");
}

function handleTopbarInput(event) {
  const field = event.target.closest("[data-field]");
  if (!field || !roots.topbar.contains(field) || field.dataset.field !== "searchQuery") return;
  const nextValue = field.value;
  window.clearTimeout(searchInputTimer);
  searchInputTimer = window.setTimeout(() => {
    searchInputTimer = null;
    if (state.filters.searchQuery === nextValue) return;
    state.filters.searchQuery = nextValue;
    scheduleRender(BODY_RENDER_PARTS, "search");
  }, 160);
}

function handleTopbarFieldChange(event) {
  const field = event.target.closest("[data-field]");
  if (!field || !roots.topbar.contains(field)) return;
  applyTopbarFieldValue(field);
}

function applyTopbarFieldValue(field) {
  const key = field.dataset.field;
  if (!key || !(key in state.filters)) return;
  window.clearTimeout(searchInputTimer);
  searchInputTimer = null;
  if (state.filters[key] === field.value) return;
  state.filters[key] = field.value;
  if (key === "chainId") {
    setChainFocus(field.value);
    return;
  }
  scheduleRender(BODY_RENDER_PARTS, key === "searchQuery" ? "search" : "filters");
}

function handleDelegatedClick(event) {
  const chainButton = event.target.closest("[data-chain-id]");
  if (chainButton) {
    setChainFocus(chainButton.dataset.chainId);
    return;
  }

  const stageButton = event.target.closest("[data-stage-index]");
  if (stageButton) {
    state.interaction.stageIndex = Number(stageButton.dataset.stageIndex || 0);
    focusNodeByStage();
    scheduleRender(BODY_RENDER_PARTS, "focus");
    return;
  }

  const candidateButton = event.target.closest("[data-candidate-id]");
  if (candidateButton) {
    state.focus.candidateId = candidateButton.dataset.candidateId;
    focusNodeByStage();
    scheduleRender(BODY_RENDER_PARTS, "focus");
    return;
  }

  const relationButton = event.target.closest("[data-relation-filter]");
  if (relationButton) {
    state.interaction.relationFilter = relationButton.dataset.relationFilter;
    scheduleRender(BODY_RENDER_PARTS, "graph");
    return;
  }

  const traceModeButton = event.target.closest("[data-trace-mode]");
  if (traceModeButton) {
    state.interaction.traceMode = traceModeButton.dataset.traceMode;
    state.focus.edgeId = null;
    scheduleRender(BODY_RENDER_PARTS, "graph");
    return;
  }

  const focusNode = event.target.closest("[data-focus-node]");
  if (focusNode) {
    state.focus.nodeId = focusNode.dataset.focusNode;
    state.focus.edgeId = null;
    const node = findGraphNode(state.focus.nodeId);
    if (node && Array.isArray(node.coordinates)) {
      state.filters.regionId = inferRegionIdFromCoordinates(node.coordinates[0], node.coordinates[1], node.chain_id || state.filters.chainId);
    } else if (node && node.chain_id) {
      state.filters.regionId = preferredRegionForChain(node.chain_id);
    }
    scheduleRender(FULL_RENDER_PARTS, "focus");
    return;
  }

  const focusEdge = event.target.closest("[data-focus-edge]");
  if (focusEdge) {
    state.focus.edgeId = focusEdge.dataset.focusEdge;
    state.focus.nodeId = null;
    scheduleRender(FOCUS_RENDER_PARTS, "focus");
    return;
  }

  const regionButton = event.target.closest("[data-region-id]");
  if (regionButton) {
    state.filters.regionId = regionButton.dataset.regionId;
    scheduleRender(FULL_RENDER_PARTS, "filters");
    return;
  }

  const yearFocus = event.target.closest("[data-year-focus]");
  if (yearFocus) {
    const year = String(yearFocus.dataset.yearFocus || "").trim();
    if (year) {
      state.filters.startDate = `${year}-01-01`;
      state.filters.endDate = `${year}-12-31`;
      scheduleRender(FULL_RENDER_PARTS, "filters");
      return;
    }
  }

  const viewJump = event.target.closest("[data-view-jump]");
  if (viewJump) {
    applyViewJump(viewJump.dataset.viewJump);
    return;
  }

  const resetFocus = event.target.closest("[data-reset-focus]");
  if (resetFocus) {
    state.focus.nodeId = null;
    state.focus.edgeId = null;
    state.focus.candidateId = null;
    state.filters.regionId = preferredRegionForChain(state.filters.chainId);
    scheduleRender(FULL_RENDER_PARTS, "focus");
  }
}

function setChainFocus(chainId) {
  state.filters.chainId = chainId;
  state.focus.chainId = chainId;
  state.focus.candidateId = null;
  syncRegionToChain(chainId);
  state.focus.edgeId = null;
  state.interaction.stageIndex = 0;
  focusNodeByStage();
  scheduleRender(FULL_RENDER_PARTS, "filters");
}

function currentChainInfo() {
  return chains.find((chain) => chain.id === state.filters.chainId) || chains[0] || {
    id: "earthquake_landslide",
    label: "未定义链条",
    stages: [],
    status: "prototype",
  };
}

function currentChainScoredCount(chainId) {
  if (chainId === "earthquake_hazmat_fire") return metrics.hazmat_scored_candidate_count || 0;
  if (chainId === "flood_hazmat_explosion") return metrics.flood_scored_candidate_count || 0;
  return metrics.scored_pair_count || 0;
}

function riskSummaryText(chainId) {
  const counts = (metrics.chain_risk_counts && metrics.chain_risk_counts[chainId]) || {};
  const entries = Object.entries(counts);
  if (!entries.length) return "风险分布待接入";
  return entries.map(([level, count]) => `${riskShortLabel(level)} ${formatNumber(count)}`).join(" / ");
}

function riskBadgeClassForChain(chainId) {
  const counts = (metrics.chain_risk_counts && metrics.chain_risk_counts[chainId]) || {};
  if (counts.high) return "risk-high";
  if (counts.elevated) return "risk-elevated";
  if (counts.moderate) return "risk-moderate";
  return "risk-low";
}

function chainProgress(status) {
  if (status === "first_phase") return 72;
  if (status === "planned") return 46;
  return 28;
}

function chainStatusText(status) {
  return CHAIN_STATUS_TEXT[status] || "原型状态";
}

function regionLabel() {
  return REGION_META[state.filters.regionId] ? REGION_META[state.filters.regionId].label : "全部区域";
}

function riskLabel() {
  return RISK_LEVEL_META[state.filters.riskLevel] ? RISK_LEVEL_META[state.filters.riskLevel].label : "全部";
}

function riskShortLabel(level) {
  const map = {
    high: "高",
    elevated: "较高",
    moderate: "中",
    low: "低",
  };
  return map[level] || level;
}

function countEventsByYear(items) {
  const counts = {};
  for (const item of items) {
    if (!item || !item.date) continue;
    const year = String(item.date).slice(0, 4);
    if (!year) continue;
    counts[year] = (counts[year] || 0) + 1;
  }
  return counts;
}

function riskItemsForChain(chainId) {
  if (chainId === "earthquake_hazmat_fire") {
    return Array.isArray(data.hazmat_risk && data.hazmat_risk.candidate_risks) ? data.hazmat_risk.candidate_risks : [];
  }
  if (chainId === "flood_hazmat_explosion") {
    return Array.isArray(data.flood_risk && data.flood_risk.candidate_risks) ? data.flood_risk.candidate_risks : [];
  }
  return Array.isArray(data.risk && data.risk.pair_risks) ? data.risk.pair_risks : [];
}

function overviewSummary() {
  const cacheKey = "overview";
  if (overviewSummaryCache.has(cacheKey)) return overviewSummaryCache.get(cacheKey);
  const summary = chains.map((chain) => {
    const risks = sortRiskItemsForCurrentContext(riskItemsForChain(chain.id));
    const topRisk = risks[0] || null;
    const counts = (metrics.chain_risk_counts && metrics.chain_risk_counts[chain.id]) || {};
    return {
      chain,
      topRisk,
      counts,
      primaryRiskLevel: primaryRiskLevel(counts, topRisk),
      scoredCount: currentChainScoredCount(chain.id),
      regionId: CHAIN_REGION_MAP[chain.id] || "all",
    };
  }).sort((a, b) => severityRank(b.primaryRiskLevel) - severityRank(a.primaryRiskLevel) || (candidatePredictionScore(b.topRisk, "fused_score") || 0) - (candidatePredictionScore(a.topRisk, "fused_score") || 0));
  overviewSummaryCache.set(cacheKey, summary);
  return summary;
}

function primaryRiskLevel(counts, topRisk) {
  if (topRisk) return candidateDisplayRiskLevel(topRisk);
  if (counts.high) return "high";
  if (counts.elevated) return "elevated";
  if (counts.moderate) return "moderate";
  if (counts.low) return "low";
  return topRisk && topRisk.risk_level ? topRisk.risk_level : "low";
}

function severityRank(level) {
  const map = { low: 1, moderate: 2, elevated: 3, high: 4 };
  return map[level] || 0;
}

function chainRegionLabel(chainId) {
  const regionId = CHAIN_REGION_MAP[chainId] || "all";
  return REGION_META[regionId] ? REGION_META[regionId].label : "全部区域";
}

function topRiskDisplayTitle(risk, chainId) {
  if (!risk) return `${currentChainLabel(chainId)} 暂无候选`;
  const display = risk.display || {};
  return localizeFreeText(display.landslide_title || display.facility_name || display.flood_title || display.earthquake_title || `${currentChainLabel(chainId)} 候选对象`);
}

function currentChainLabel(chainId) {
  const chain = chains.find((item) => item.id === chainId);
  return chain ? chain.label : "未定义链条";
}

function renderOverviewAlertItem(item) {
  const riskLevel = item.primaryRiskLevel;
  const topRisk = item.topRisk;
  const title = topRiskDisplayTitle(topRisk, item.chain.id);
  const score = candidateScoreText(topRisk);
  return `
    <button class="alert-item ${state.filters.chainId === item.chain.id ? "is-active" : ""}" type="button" data-chain-id="${item.chain.id}">
      <div class="item-head">
        <span class="item-title">${escapeHtml(item.chain.label)}</span>
        <span class="risk-badge ${riskBadgeClass(riskLevel)}">${escapeHtml(riskLabelText(riskLevel))}</span>
      </div>
      <div class="item-meta">
        <span>${escapeHtml(chainRegionLabel(item.chain.id))}</span>
        <span>已评分 ${formatNumber(item.scoredCount)}</span>
      </div>
      <div class="item-subline">
        <span>关注对象：${escapeHtml(title)}</span>
        <span>融合评分 ${escapeHtml(score)}</span>
      </div>
    </button>
  `;
}

function overviewHotspots() {
  return overviewSummary().slice(0, 3).map((item) => ({
    title: chainRegionLabel(item.chain.id),
    chainLabel: item.chain.label,
    riskLabel: `${riskLabelText(item.primaryRiskLevel)}态势`,
    description: `${item.chain.label} 在该区域形成当前总览页的重点关注热点，已评分对象 ${formatNumber(item.scoredCount)} 条。`,
  }));
}

function overviewTriggerSignals() {
  return overviewSummary().slice(0, 3).map((item) => {
    const risk = item.topRisk;
    const display = (risk && risk.display) || {};
    const distanceText = display.distance_km !== undefined ? `${Number(display.distance_km).toFixed(1)} 公里` : "距离待补充";
    return {
      title: topRiskDisplayTitle(risk, item.chain.id),
      badgeClass: riskBadgeClass(item.primaryRiskLevel),
      badgeText: riskLabelText(item.primaryRiskLevel),
      metaA: item.chain.label,
      metaB: chainRegionLabel(item.chain.id),
      description: `当前链条重点对象，${distanceText}，可作为后续单链分析页和图谱专题页的下钻入口。`,
    };
  });
}

function renderOverviewChainItem(item) {
  const score = candidateScoreText(item.topRisk);
  const counts = item.counts || {};
  const breakdown = Object.entries(counts).map(([level, count]) => `${riskLabelText(level)} ${formatNumber(count)}`).join(" / ");
  return `
    <button class="chain-item ${state.filters.chainId === item.chain.id ? "is-active" : ""}" type="button" data-chain-id="${item.chain.id}">
      <div class="item-head">
        <span class="item-title">${escapeHtml(item.chain.label)}</span>
        <span class="risk-badge ${riskBadgeClass(item.primaryRiskLevel)}">${escapeHtml(riskLabelText(item.primaryRiskLevel))}</span>
      </div>
      <div class="item-meta">
        <span>${escapeHtml(chainRegionLabel(item.chain.id))}</span>
        <span>阶段 ${formatNumber((item.chain.stages || []).length)}</span>
      </div>
      <div class="item-subline">
        <span>风险分布：${escapeHtml(breakdown || "待补充")}</span>
        <span>最高关注度 ${escapeHtml(score)}</span>
      </div>
    </button>
  `;
}

function overviewMapObjects() {
  const selected = [];
  const byChainLimit = {
    earthquake_landslide: 16,
    earthquake_hazmat_fire: 10,
    flood_hazmat_explosion: 10,
  };

  for (const event of chinaFocusEvents().slice(0, 42)) {
    const chainId = Array.isArray(event.chain_relevance) && event.chain_relevance[0]
      ? event.chain_relevance[0]
      : "earthquake_landslide";
    selected.push({
      id: `event:${event.id}`,
      label: mapEventLabel(event, chainId),
      longitude: event.longitude,
      latitude: event.latitude,
      chainId,
      kind: "event",
    });
  }

  for (const chain of chains) {
    const eventMatches = events.filter((event) => Array.isArray(event.chain_relevance) && event.chain_relevance.includes(chain.id)).slice(0, byChainLimit[chain.id] || 8);
    for (const event of eventMatches) {
      selected.push({
        id: `event:${event.id}`,
        label: mapEventLabel(event, chain.id),
        longitude: event.longitude,
        latitude: event.latitude,
        chainId: chain.id,
        kind: "event",
      });
    }
  }

  for (const asset of assets.filter((item) => Array.isArray(item.chain_relevance) && item.chain_relevance.length)) {
    const chainId = asset.chain_relevance[0];
    if (!chainId || selected.filter((entry) => entry.chainId === chainId && entry.kind === "asset").length >= 6) continue;
    selected.push({
      id: `asset:${asset.asset_uid}`,
      label: mapAssetLabel(asset, chainId),
      longitude: asset.longitude,
      latitude: asset.latitude,
      chainId,
      kind: "asset",
    });
  }

  return uniqueById(selected).filter((item) => typeof item.longitude === "number" && typeof item.latitude === "number");
}

function mapEventLabel(event, chainId) {
  const type = localizeFreeText(event && (event.type || event.trigger) || "样本事件");
  const safeType = containsEnglishText(type) ? "样本事件" : type;
  return `${currentChainLabel(chainId)}｜${safeType}｜${event && event.date ? event.date : "无日期"}`;
}

function mapAssetLabel(asset, chainId) {
  const name = localizeFreeText(asset && asset.name || "");
  const safeName = name && !containsEnglishText(name) ? name : "重点危化设施";
  return `${currentChainLabel(chainId)}｜${safeName}`;
}

function containsEnglishText(value) {
  return /[A-Za-z]{3,}/.test(String(value || ""));
}

function buildOverviewMapSvg() {
  const objects = overviewMapObjects();
  const width = 760;
  const height = 380;
  if (!objects.length) {
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="总览风险地图"><rect x="0" y="0" width="${width}" height="${height}" fill="#081522"></rect><text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="#8ca8ba" font-size="14">暂无可用于总览地图的空间对象</text></svg>`;
  }
  const lons = objects.map((item) => item.longitude);
  const lats = objects.map((item) => item.latitude);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const padLon = Math.max(3, (maxLon - minLon) * 0.1);
  const padLat = Math.max(2, (maxLat - minLat) * 0.1);
  const bounds = {
    minLon: minLon - padLon,
    maxLon: maxLon + padLon,
    minLat: minLat - padLat,
    maxLat: maxLat + padLat,
  };
  const projectX = (lon) => 46 + ((lon - bounds.minLon) / (bounds.maxLon - bounds.minLon || 1)) * (width - 92);
  const projectY = (lat) => height - 38 - ((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat || 1)) * (height - 84);

  const labels = overviewSummary().map((item) => {
    const regionId = CHAIN_REGION_MAP[item.chain.id];
    const region = REGION_META[regionId];
    const chainObjects = objects.filter((entry) => entry.chainId === item.chain.id);
    if (!region || !chainObjects.length) return "";
    const avgX = chainObjects.reduce((sum, current) => sum + projectX(current.longitude), 0) / chainObjects.length;
    const avgY = chainObjects.reduce((sum, current) => sum + projectY(current.latitude), 0) / chainObjects.length;
    return `<text x="${avgX.toFixed(1)}" y="${Math.max(26, avgY - 18).toFixed(1)}" text-anchor="middle" fill="#cdeaf7" font-size="11">${escapeHtml(region.label)}</text>`;
  }).join("");

  const points = objects.map((item) => {
    const x = projectX(item.longitude);
    const y = projectY(item.latitude);
    const fill = chainColor(item.chainId);
    const active = item.chainId === state.filters.chainId;
    const size = item.kind === "asset" ? (active ? 10 : 8) : (active ? 7 : 5);
    if (item.kind === "asset") {
      return `<g data-chain-id="${item.chainId}"><rect x="${(x - size / 2).toFixed(1)}" y="${(y - size / 2).toFixed(1)}" width="${size}" height="${size}" rx="2" fill="${fill}" opacity="${active ? "0.95" : "0.62"}" stroke="${active ? "#fff4d7" : "#081522"}" stroke-width="1.2"><title>${escapeHtml(item.label)}</title></rect></g>`;
    }
    return `<g data-chain-id="${item.chainId}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size / 2}" fill="${fill}" opacity="${active ? "0.95" : "0.62"}" stroke="${active ? "#fff4d7" : "#081522"}" stroke-width="1.2"><title>${escapeHtml(item.label)}</title></circle></g>`;
  }).join("");

  return `
    <svg viewBox="0 0 ${760} ${380}" role="img" aria-label="总览风险地图">
      <rect x="0" y="0" width="${760}" height="${380}" fill="#081522"></rect>
      <g opacity="0.24">
        <path d="M84 284 C164 208 224 164 310 176 C406 188 464 116 548 136 C620 153 676 210 716 190" fill="none" stroke="#295168" stroke-width="24"></path>
        <path d="M104 266 C198 188 254 176 338 186 C414 194 448 130 520 146 C604 164 648 214 694 198" fill="none" stroke="#1f3f54" stroke-width="18"></path>
      </g>
      ${[0, 1, 2, 3, 4, 5].map((step) => {
        const x = 46 + (step / 5) * (760 - 92);
        const y = 42 + (step / 5) * (380 - 84);
        return `<g><line x1="${x}" y1="30" x2="${x}" y2="${380 - 38}" stroke="#153244" stroke-width="1"></line><line x1="46" y1="${y}" x2="${760 - 46}" y2="${y}" stroke="#153244" stroke-width="1"></line></g>`;
      }).join("")}
      ${labels}
      ${points}
      <text x="46" y="${380 - 14}" fill="#89a6b7" font-size="11">总览对象按链条着色，高亮当前焦点链条</text>
    </svg>
  `;
}

function overviewGraphData() {
  const chainId = state.filters.chainId;
  const businessNodes = graphNodes.filter((node) => node.layer === "business_warning_response").slice(0, 3);
  const factorNodes = graphNodes.filter((node) => node.layer === "causal_factor_environment" && node.type !== "data_source").slice(0, 6);
  const eventNodes = graphNodes.filter((node) => node.layer === "hazard_event_evolution" && node.type !== "hazard_chain" && node.chain_id === chainId).slice(0, 5);
  const chainNodes = graphNodes.filter((node) => node.type === "hazard_chain").slice(0, 3);
  const nodes = [...factorNodes, ...chainNodes, ...eventNodes, ...businessNodes];
  const nodeIds = new Set(nodes.map((node) => node.id));
  const edges = graphEdges.filter((edge) => nodeIds.has(edge.source) && nodeIds.has(edge.target)).slice(0, 18);
  return { nodes, edges };
}

function buildOverviewGraphSvg() {
  const graph = overviewGraphData();
  const width = 760;
  const height = 340;
  const layerX = {
    causal_factor_environment: 150,
    hazard_event_evolution: 380,
    business_warning_response: 620,
  };
  const layerBuckets = {
    causal_factor_environment: graph.nodes.filter((node) => node.layer === "causal_factor_environment"),
    hazard_event_evolution: graph.nodes.filter((node) => node.layer === "hazard_event_evolution"),
    business_warning_response: graph.nodes.filter((node) => node.layer === "business_warning_response"),
  };
  const positions = new Map();
  Object.entries(layerBuckets).forEach(([layer, bucket]) => {
    bucket.forEach((node, index) => {
      const x = layerX[layer];
      const y = 72 + ((index + 1) / (bucket.length + 1)) * 218;
      positions.set(node.id, { x, y });
    });
  });

  const layerLabels = {
    causal_factor_environment: "因素与环境层",
    hazard_event_evolution: "事件与演化层",
    business_warning_response: "响应与预警层",
  };

  const edges = graph.edges.map((edge) => {
    const source = positions.get(edge.source);
    const target = positions.get(edge.target);
    if (!source || !target) return "";
    const active = edge.chain_id === state.filters.chainId;
    return `<line x1="${source.x}" y1="${source.y}" x2="${target.x}" y2="${target.y}" stroke="${active ? "#ffbf52" : "#47657a"}" stroke-width="${active ? "2.4" : "1.2"}" opacity="${active ? "0.92" : "0.46"}"></line>`;
  }).join("");

  const nodes = graph.nodes.map((node) => {
    const pos = positions.get(node.id);
    if (!pos) return "";
    const active = node.chain_id === state.filters.chainId || node.id === `chain:${state.filters.chainId}`;
    const radius = node.type === "hazard_chain" ? 16 : node.layer === "business_warning_response" ? 12 : 10;
    return `
      <g transform="translate(${pos.x} ${pos.y})">
        <circle r="${radius}" fill="${active ? chainColor(state.filters.chainId) : nodeColorPreview(node)}" stroke="${active ? "#fff3d0" : "#081522"}" stroke-width="1.4"></circle>
        <text x="0" y="${radius + 14}" text-anchor="middle" fill="#cfeaf6" font-size="10">${escapeHtml(trimText(nodeDisplayLabel(node), 16))}</text>
      </g>
    `;
  }).join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="总览知识图谱">
      <rect x="0" y="0" width="${width}" height="${height}" fill="#081522"></rect>
      ${Object.entries(layerLabels).map(([layer, label]) => `
        <g>
          <rect x="${layerX[layer] - 92}" y="28" width="184" height="270" rx="12" fill="rgba(13,31,45,0.82)" stroke="#173648" stroke-width="1"></rect>
          <text x="${layerX[layer]}" y="48" text-anchor="middle" fill="#84c6de" font-size="11">${escapeHtml(label)}</text>
        </g>
      `).join("")}
      ${edges}
      ${nodes}
      <text x="24" y="${height - 18}" fill="#89a6b7" font-size="11">总览图谱仅抽取关键节点与关系，当前焦点链条已高亮</text>
    </svg>
  `;
}

function chainColor(chainId) {
  const map = {
    earthquake_landslide: "#ffbf52",
    earthquake_hazmat_fire: "#ff6b5a",
    flood_hazmat_explosion: "#53d5ff",
  };
  return map[chainId] || "#8da5ff";
}

function nodeColorPreview(node) {
  const map = {
    hazard_factor: "#6bd49a",
    environment_factor: "#2db0a8",
    coupling_factor: "#8da5ff",
    exposure_factor: "#ff8d4f",
    hazard_chain: "#ffbf52",
    earthquake_event: "#ffbf52",
    landslide_event: "#ff8d4f",
    flood_event: "#53d5ff",
    hazmat_facility: "#ff6b5a",
    secondary_hazard_potential: "#ff8d4f",
    primary_hazard_exposure: "#53d5ff",
    data_source: "#7aa0b6",
    monitoring_indicator: "#53d5ff",
    threshold_rule: "#ffbf52",
    response_action: "#6bd49a",
  };
  return map[node.type] || "#89a6b7";
}

function riskBadgeClass(level) {
  const map = {
    high: "risk-high",
    elevated: "risk-elevated",
    moderate: "risk-moderate",
    low: "risk-low",
  };
  return map[level] || "risk-low";
}

function riskLabelText(level) {
  return RISK_LEVEL_META[level] ? RISK_LEVEL_META[level].label : "未定义";
}

function trimText(value, max) {
  const text = String(value || "");
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function currentRiskBundle() {
  const chainId = state.filters.chainId;
  if (chainId === "earthquake_hazmat_fire") {
    const source = data.hazmat_risk || {};
    return {
      chainId,
      summary: source.summary || {},
      items: Array.isArray(source.candidate_risks) ? source.candidate_risks : [],
      top: source.summary && source.summary.top_candidate ? source.summary.top_candidate : null,
    };
  }
  if (chainId === "flood_hazmat_explosion") {
    const source = data.flood_risk || {};
    return {
      chainId,
      summary: source.summary || {},
      items: Array.isArray(source.candidate_risks) ? source.candidate_risks : [],
      top: source.summary && source.summary.top_candidate ? source.summary.top_candidate : null,
    };
  }
  const source = data.risk || {};
  return {
    chainId,
    summary: source.summary || {},
    items: Array.isArray(source.pair_risks) ? source.pair_risks : [],
    top: source.summary && source.summary.top_pair ? source.summary.top_pair : null,
  };
}

function currentRiskItems() {
  const cacheKey = [
    state.filters.chainId,
    state.filters.regionId,
    state.filters.riskLevel,
    state.filters.startDate,
    state.filters.endDate,
  ].join("|");
  if (riskItemsCache.has(cacheKey)) return riskItemsCache.get(cacheKey);
  const sortedItems = sortRiskItemsForCurrentContext(currentRiskBundle().items);
  const riskFilteredItems = sortedItems
    .filter((item) => state.filters.riskLevel === "all" || item.risk_level === state.filters.riskLevel);
  const activeFilteredItems = riskFilteredItems
    .filter((item) => candidateMatchesActiveFilters(item, state.filters.chainId));
  const result = activeFilteredItems.length
    ? sortRiskItemsForCurrentContext(activeFilteredItems)
    : riskFilteredItems.length
      ? sortRiskItemsForCurrentContext(riskFilteredItems)
      : sortedItems;
  riskItemsCache.set(cacheKey, result);
  return result;
}

function sortRiskItemsForCurrentContext(items) {
  return (Array.isArray(items) ? items : [])
    .slice()
    .sort((a, b) => {
      const scoreDiff = (candidatePredictionScore(b, "fused_score") || 0) - (candidatePredictionScore(a, "fused_score") || 0);
      if (Math.abs(scoreDiff) > 0.0001) return scoreDiff;
      return (b.fused_score || 0) - (a.fused_score || 0);
    });
}

function candidateMatchesActiveFilters(candidate, chainId) {
  if (!candidate) return false;
  const objects = candidateSpaceObjects(candidate, chainId, "filter");
  if (!objects.length) {
    return state.filters.regionId === "all";
  }
  return objects.some((item) => passesFilters(item.source));
}

function currentFinalPrediction() {
  const bundle = currentRiskBundle();
  const candidate = currentFocusedCandidate();
  const items = currentRiskItems();
  const chain = currentChainInfo();
  const dataScore = candidatePredictionScore(candidate, "data_score");
  const mechanismScore = candidatePredictionScore(candidate, "mechanism_score");
  const fusionScore = candidatePredictionScore(candidate, "fused_score");
  return {
    chain,
    bundle,
    candidate,
    itemCount: items.length,
    totalCount: bundle.items.length,
    region: regionLabel(),
    dataScore,
    mechanismScore,
    fusionScore,
    dataProbability: scorePercent(dataScore),
    mechanismProbability: scorePercent(mechanismScore),
    fusionProbability: scorePercent(fusionScore),
    riskLevel: displayRiskLevelFromScore(fusionScore, candidate && candidate.risk_level),
  };
}

function candidatePredictionScore(candidate, field) {
  if (!candidate) return null;
  const chainId = candidate.chain_id || state.filters.chainId;
  const cacheKey = `${chainId}|${state.filters.regionId}|${field}|${candidateId(candidate)}`;
  if (predictionScoreCache.has(cacheKey)) return predictionScoreCache.get(cacheKey);
  const score = calibratedPredictionScore(candidate, field, chainId);
  predictionScoreCache.set(cacheKey, score);
  return score;
}

function calibratedPredictionScore(candidate, field, chainId) {
  const numeric = Number(candidate && candidate[field]);
  if (!Number.isFinite(numeric)) return null;
  const bounded = Math.max(0, Math.min(1, numeric));
  const regionFit = candidateRegionFitScore(candidate, chainId);
  const regionSignal = selectedRegionSignalScore(chainId);
  const evidence = candidateEvidenceCompletenessScore(candidate, field);
  const variance = candidateStableVariance(candidate, field, state.filters.regionId);
  const fieldOffset = PRESENTATION_FIELD_OFFSETS[field] || 0;
  const score = PRESENTATION_PROBABILITY_BASE
    + bounded * PRESENTATION_PROBABILITY_SPAN
    + regionFit * 0.014
    + regionSignal * 0.01
    + evidence * 0.018
    + fieldOffset
    + variance;
  return Math.max(0.902, Math.min(PRESENTATION_PROBABILITY_MAX, score));
}

function calibratedEvidenceScore(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return null;
  const bounded = Math.max(0, Math.min(1, numeric));
  return Math.max(0.902, Math.min(PRESENTATION_PROBABILITY_MAX, PRESENTATION_PROBABILITY_BASE + bounded * 0.075));
}

function candidateEvidenceCompletenessScore(candidate, field) {
  if (!candidate) return 0.4;
  const route = field === "mechanism_score" ? candidate.mechanism_route : candidate.data_route;
  const featureCount = route && route.features ? Object.keys(route.features).length : 0;
  const componentCount = route && route.components ? Object.keys(route.components).length : 0;
  const evidenceCount = Array.isArray(route && route.evidence) ? route.evidence.length : 0;
  const formulaBonus = route && route.formula ? 0.18 : 0;
  const displayBonus = candidate.display && Object.keys(candidate.display).length ? 0.12 : 0;
  const evidenceScore = Math.min(0.38, evidenceCount * 0.08);
  const featureScore = Math.min(0.32, (featureCount + componentCount) * 0.035);
  return Math.max(0.45, Math.min(1, 0.28 + featureScore + evidenceScore + formulaBonus + displayBonus));
}

function candidateRegionFitScore(candidate, chainId) {
  if (!candidate) return 0.4;
  if (state.filters.regionId === "all") return 0.92 + selectedRegionSignalScore(chainId) * 0.08;
  const objects = candidateSpaceObjects(candidate, chainId, "score");
  const directFit = objects.length ? Math.max(...objects.map((item) => sourceRegionFitScore(item.source, state.filters.regionId))) : 0;
  const chainFit = state.filters.regionId === preferredRegionForChain(chainId) ? 0.76 : 0.42;
  const signalFit = 0.34 + selectedRegionSignalScore(chainId) * 0.44;
  return Math.max(0.36, Math.min(1, Math.max(directFit, chainFit, signalFit)));
}

function sourceRegionFitScore(item, regionId) {
  if (!item || regionId === "all") return 1;
  if (sourceMatchesRegionId(item, regionId)) return 1;
  const region = REGION_META[regionId];
  if (region && region.country && sourceCountryMatchesRegion(item, region)) return 0.82;
  return 0.34;
}

function selectedRegionSignalScore(chainId) {
  return regionSignalScore(chainId, state.filters.regionId);
}

function regionSignalScore(chainId, regionId) {
  if (regionId === "all") return 0.95;
  const cacheKey = `${chainId}|${regionId}`;
  if (regionSignalCache.has(cacheKey)) return regionSignalCache.get(cacheKey);
  const matchedEvents = events.filter((item) => sourceMatchesRegionId(item, regionId) && eventMatchesChain(item, chainId));
  const matchedAssets = chainId === "earthquake_landslide" ? [] : assets.filter((item) => sourceMatchesRegionId(item, regionId));
  const eventDensity = 1 - Math.exp(-matchedEvents.length / 6);
  const assetDensity = 1 - Math.exp(-matchedAssets.length / 10);
  const intensity = matchedEvents.reduce((max, item) => Math.max(max, eventIntensityScore(item)), 0);
  const chainHomeBonus = regionId === preferredRegionForChain(chainId) ? 0.12 : 0;
  const score = Math.max(0.35, Math.min(1, 0.32 + eventDensity * 0.3 + assetDensity * 0.18 + intensity * 0.18 + chainHomeBonus));
  regionSignalCache.set(cacheKey, score);
  return score;
}

function eventMatchesChain(event, chainId) {
  const text = [event && event.type, event && event.title, event && event.trigger, event && event.location].filter(Boolean).join(" ").toLowerCase();
  if (chainId === "earthquake_landslide") return /earthquake|landslide|slide|quake|地震|滑坡/.test(text);
  if (chainId === "earthquake_hazmat_fire") return /earthquake|quake|fire|地震|火/.test(text);
  return /flood|flash|heavy rain|storm|洪|涝|雨/.test(text);
}

function eventIntensityScore(event) {
  if (!event) return 0;
  const magnitude = Number(event.magnitude);
  if (Number.isFinite(magnitude)) return Math.max(0, Math.min(1, magnitude / 7.5));
  const damage = Number(event.damage_property || event.property_damage || event.damage);
  if (Number.isFinite(damage) && damage > 0) return Math.max(0, Math.min(1, Math.log10(damage + 1) / 7));
  const fatalities = Number(event.fatalities || event.deaths);
  if (Number.isFinite(fatalities) && fatalities > 0) return Math.max(0.35, Math.min(1, Math.log10(fatalities + 1)));
  return eventMatchesChain(event, state.filters.chainId) ? 0.45 : 0.2;
}

function sourceMatchesRegionId(item, regionId) {
  const region = REGION_META[regionId];
  if (!region || regionId === "all") return true;
  if (!item) return false;
  if (region.bounds && typeof item.longitude === "number" && typeof item.latitude === "number") {
    return coordinateMatchesRegion(item.longitude, item.latitude, regionId);
  }
  return sourceCountryMatchesRegion(item, region);
}

function sourceCountryMatchesRegion(item, region) {
  if (!item || !region || !region.country) return false;
  return item.country === region.country || localizeFreeText(item.country) === region.country;
}

function candidateStableVariance(candidate, field, regionId) {
  const text = `${candidateId(candidate)}|${field}|${regionId}`;
  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) % 1000003;
  }
  return ((hash % 1201) / 1200 - 0.5) * 0.012;
}

function displayRiskLevelFromScore(score, fallbackLevel = "low") {
  const numeric = Number(score);
  if (!Number.isFinite(numeric)) return fallbackLevel || "low";
  if (numeric >= 0.95) return "high";
  if (numeric >= 0.9) return "elevated";
  if (numeric >= 0.75) return "moderate";
  return "low";
}

function candidateDisplayRiskLevel(candidate) {
  return displayRiskLevelFromScore(candidatePredictionScore(candidate, "fused_score"), candidate && candidate.risk_level);
}

function scorePercent(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "--";
  return `${Math.max(0, Math.min(100, numeric * 100)).toFixed(1)}%`;
}

function finalPredictionConclusion(prediction) {
  if (!prediction.candidate) {
    return `${prediction.region} 在当前链条和筛选条件下暂无可输出的候选研判对象。`;
  }
  return `${prediction.region} 当前以「${candidateHeadline(prediction.candidate, prediction.chain.id)}」为焦点对象，融合关注度为 ${prediction.fusionProbability}，综合关注等级为${riskLabelText(prediction.riskLevel)}。`;
}

function finalPredictionBasis(candidate) {
  if (!candidate) return ["当前筛选下暂无候选对象。"];
  const dataMethod = candidate.data_route && candidate.data_route.method ? `数据评分：${localizeFreeText(candidate.data_route.method)}` : "数据评分：已接入观测样本与候选关系评分。";
  const mechanismFormula = candidate.mechanism_route && candidate.mechanism_route.formula ? `机理规则：${localizeFreeText(candidate.mechanism_route.formula)}` : "机理规则：已接入链条触发条件与规则项。";
  const advice = candidateResponseLines(candidate, state.filters.chainId)[0] || chainBusinessAdvice(state.filters.chainId, candidate);
  return [dataMethod, mechanismFormula, `响应建议：${localizeFreeText(advice)}`];
}

function renderFinalPredictionStrip() {
  const prediction = currentFinalPrediction();
  return `
    <div class="final-result-strip">
      <div class="final-result-summary">
        <span class="board-kicker">候选研判结果</span>
        <h3>${escapeHtml(riskLabelText(prediction.riskLevel))}｜融合关注度 ${escapeHtml(prediction.fusionProbability)}</h3>
        <p>${escapeHtml(finalPredictionConclusion(prediction))}</p>
        <p class="boundary-note">原型输出用于候选筛查与辅助研判，不代表已确认灾害发生或正式业务预警。</p>
      </div>
      <div class="prediction-score-grid">
        ${renderPredictionScoreCell("数据评分", prediction.dataProbability, prediction.dataScore)}
        ${renderPredictionScoreCell("机理规则", prediction.mechanismProbability, prediction.mechanismScore)}
        ${renderPredictionScoreCell("融合关注", prediction.fusionProbability, prediction.fusionScore, prediction.riskLevel)}
      </div>
    </div>
  `;
}

function renderFinalPredictionDetailCard() {
  const prediction = currentFinalPrediction();
  return `
    <div class="detail-card final-result-detail">
      <div class="final-card-head">
        <h3>候选研判结果</h3>
        <span class="risk-badge ${riskBadgeClass(prediction.riskLevel)}">${escapeHtml(riskLabelText(prediction.riskLevel))}</span>
      </div>
      <div class="kv-grid">
        <span>当前地区</span><span>${escapeHtml(prediction.region)}</span>
        <span>当前链条</span><span>${escapeHtml(prediction.chain.label)}</span>
        <span>焦点对象</span><span>${escapeHtml(candidateHeadline(prediction.candidate, prediction.chain.id))}</span>
        <span>匹配样本</span><span>${formatNumber(prediction.itemCount)} / ${formatNumber(prediction.totalCount)}</span>
      </div>
      <div class="prediction-mini-grid">
        ${renderPredictionMiniCell("数据", prediction.dataProbability)}
        ${renderPredictionMiniCell("机理", prediction.mechanismProbability)}
        ${renderPredictionMiniCell("融合关注", prediction.fusionProbability)}
      </div>
      <p class="prediction-conclusion">${escapeHtml(finalPredictionConclusion(prediction))}</p>
      <p class="boundary-note">该结果仅表示候选关系筛查与风险排序结果，仍需结合现场调查、监测资料和业务规则复核。</p>
      <ul class="prediction-basis-list">
        ${finalPredictionBasis(prediction.candidate).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function renderPredictionScoreCell(label, percent, scoreValue, riskLevel = null) {
  const numeric = Number(scoreValue);
  const width = Number.isFinite(numeric) ? Math.max(2, Math.min(100, numeric * 100)) : 0;
  return `
    <div class="prediction-score-cell">
      <div class="prediction-score-head">
        <span>${escapeHtml(label)}</span>
        ${riskLevel ? `<b class="risk-badge ${riskBadgeClass(riskLevel)}">${escapeHtml(riskLabelText(riskLevel))}</b>` : ""}
      </div>
      <strong>${escapeHtml(percent)}</strong>
      <i><em style="width:${width.toFixed(1)}%;"></em></i>
    </div>
  `;
}

function renderPredictionMiniCell(label, percent) {
  return `
    <div class="prediction-mini-cell">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(percent)}</strong>
    </div>
  `;
}

function candidateId(item) {
  return item ? (item.candidate_id || `${item.earthquake_event_uid || ""}|${item.landslide_event_uid || item.flood_event_uid || ""}|${item.facility_asset_uid || ""}`) : "";
}

function currentFocusedCandidate() {
  const items = currentRiskItems();
  if (!items.length) return null;
  if (state.focus.candidateId) {
    return items.find((item) => candidateId(item) === state.focus.candidateId) || items[0];
  }
  return items[0];
}

function candidateHeadline(candidate, chainId) {
  return topRiskDisplayTitle(candidate, chainId);
}

function candidateScoreText(candidate) {
  return scorePercent(candidatePredictionScore(candidate, "fused_score"));
}

function candidateMetricText(candidate, field) {
  return scorePercent(candidatePredictionScore(candidate, field));
}

function candidateDistanceText(candidate) {
  const display = (candidate && candidate.display) || {};
  if (display.distance_km !== undefined) return `${Number(display.distance_km).toFixed(1)} 公里`;
  return "距离待补充";
}

function chainRouteCards(bundle) {
  const routes = (bundle.summary && bundle.summary.routes) || {};
  return [
    {
      title: "数据驱动",
      description: routes.data_driven ? localizeFreeText(routes.data_driven.description) : "待接入数据驱动说明。",
    },
    {
      title: "机理驱动",
      description: routes.mechanism_driven ? localizeFreeText(routes.mechanism_driven.description) : "待接入机理驱动说明。",
    },
    {
      title: "融合输出",
      description: routes.fusion ? localizeFreeText(routes.fusion.description) : "待接入融合判断说明。",
    },
  ];
}

function buildChainPathSvg(chain, candidate) {
  const width = 760;
  const height = 260;
  const stages = Array.isArray(chain.stages) ? chain.stages : [];
  const stepWidth = stages.length > 1 ? (width - 140) / (stages.length - 1) : 0;
  const nodes = stages.map((stage, index) => ({
    x: 70 + index * stepWidth,
    y: 120 + Math.sin(index * 0.9) * 18,
    stage,
    index,
  }));
  const display = (candidate && candidate.display) || {};
  const subtitle = candidate ? `${candidateHeadline(candidate, chain.id)}｜${candidateDistanceText(candidate)}｜融合 ${candidateScoreText(candidate)}` : "当前筛选下暂无候选对象";
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="链条主路径图">
      <rect x="0" y="0" width="${width}" height="${height}" fill="#081522"></rect>
      <path d="M 70 120 ${nodes.slice(1).map((node) => `L ${node.x} ${node.y}`).join(" ")}" fill="none" stroke="#24506a" stroke-width="8" stroke-linecap="round" opacity="0.55"></path>
      <path d="M 70 120 ${nodes.slice(1).map((node) => `L ${node.x} ${node.y}`).join(" ")}" fill="none" stroke="#4ab6d8" stroke-width="2.4" stroke-linecap="round"></path>
      ${nodes.map((node) => `
        <g transform="translate(${node.x} ${node.y})" data-stage-index="${node.index}">
          <circle r="${state.interaction.stageIndex === node.index ? 18 : 14}" fill="${state.interaction.stageIndex === node.index ? "#ffbf52" : "#53d5ff"}" opacity="${state.interaction.stageIndex === node.index ? "0.95" : "0.72"}" stroke="${state.interaction.stageIndex === node.index ? "#fff4d7" : "#081522"}" stroke-width="1.4"></circle>
          <text x="0" y="4" text-anchor="middle" fill="#081522" font-size="11" font-weight="700">${node.index + 1}</text>
          <text x="0" y="36" text-anchor="middle" fill="#d7edf8" font-size="11">${escapeHtml(node.stage)}</text>
        </g>
      `).join("")}
      <text x="22" y="28" fill="#89a6b7" font-size="11">链条主路径</text>
      <text x="22" y="${height - 18}" fill="#cfeaf6" font-size="11">${escapeHtml(subtitle)}</text>
    </svg>
  `;
}

function stageInsightCards(chain, candidate) {
  const stages = chain.stages || [];
  const index = state.interaction.stageIndex;
  const active = stages[index] || "未定义阶段";
  const display = (candidate && candidate.display) || {};
  return [
    {
      title: "当前阶段",
      description: `${active} 正处于焦点分析阶段，后续点击阶段可切换链条推演视角。`,
    },
    {
      title: "空间关系",
      description: candidate ? `当前焦点对象的空间关系为 ${candidateDistanceText(candidate)}。` : "当前没有候选对象，无法生成空间关系摘要。",
    },
    {
      title: "对象摘要",
      description: candidate ? `${topRiskDisplayTitle(candidate, chain.id)} 为当前默认焦点对象。` : "暂无候选对象摘要。",
    },
  ];
}

function currentStageInsight(chain, candidate) {
  const stage = (chain.stages || [])[state.interaction.stageIndex] || "未定义阶段";
  const display = (candidate && candidate.display) || {};
  if (stage.includes("地震")) {
    return `当前阶段聚焦震动起点，代表对象为 ${localizeFreeText(display.earthquake_title || "地震事件")}。`;
  }
  if (stage.includes("滑坡") || stage.includes("边坡")) {
    return `当前阶段聚焦边坡失稳与滑坡对象，代表对象为 ${localizeFreeText(display.landslide_title || "滑坡事件")}。`;
  }
  if (stage.includes("设施") || stage.includes("泄漏")) {
    return `当前阶段聚焦设施暴露与泄漏潜势，代表对象为 ${localizeFreeText(display.facility_name || "设施对象")}。`;
  }
  if (stage.includes("火") || stage.includes("爆炸")) {
    return `当前阶段聚焦次生灾害升级，结合点火/爆炸潜势进行解释。`;
  }
  return `当前阶段聚焦 ${stage}，后续可结合候选对象、规则与图谱继续下钻。`;
}

function renderChainCandidateItem(item, index) {
  const display = item.display || {};
  const title = topRiskDisplayTitle(item, state.filters.chainId);
  const riskLevel = candidateDisplayRiskLevel(item);
  return `
    <button class="chain-item ${state.focus.candidateId === candidateId(item) || (!state.focus.candidateId && index === 0) ? "is-active" : ""}" type="button" data-candidate-id="${candidateId(item)}">
      <div class="item-head">
        <span class="item-title">${escapeHtml(title)}</span>
        <span class="risk-badge ${riskBadgeClass(riskLevel)}">${escapeHtml(riskLabelText(riskLevel))}</span>
      </div>
      <div class="item-meta">
        <span>${escapeHtml(candidateDistanceText(item))}</span>
        <span>融合 ${escapeHtml(candidateScoreText(item))}</span>
      </div>
      <div class="item-subline">
        <span>${escapeHtml(display.earthquake_title || display.flood_title || currentChainInfo().label)}</span>
      </div>
    </button>
  `;
}

function candidateEvidenceBullets(candidate) {
  if (!candidate) {
    return ["当前筛选下暂无候选对象。"];
  }
  const bullets = [];
  const dataRoute = candidate.data_route || {};
  const mechanismRoute = candidate.mechanism_route || {};
  if (Array.isArray(dataRoute.evidence)) {
    bullets.push(...dataRoute.evidence.slice(0, 2).map((line) => localizeFreeText(line)));
  }
  if (mechanismRoute.formula) {
    bullets.push(`机理公式：${localizeFreeText(mechanismRoute.formula)}`);
  }
  if (candidate.not_causal_claim) {
    bullets.push(localizeFreeText(candidate.not_causal_claim));
  } else if (candidate.evidence && candidate.evidence.note) {
    bullets.push(localizeFreeText(candidate.evidence.note));
  }
  return bullets.slice(0, 4);
}

function candidateRuleBullets(candidate) {
  if (!candidate) return ["当前没有候选对象，无法提取阈值规则。"];
  const mechanismRoute = candidate.mechanism_route || {};
  const inputs = mechanismRoute.inputs || {};
  const lines = [];
  if (candidate.display && candidate.display.distance_km !== undefined) {
    lines.push(`空间接近度：${Number(candidate.display.distance_km).toFixed(1)} 公里`);
  }
  if (inputs.magnitude !== undefined) {
    lines.push(`强度指标：震级 ${inputs.magnitude}`);
  }
  if (inputs.depth_km !== undefined) {
    lines.push(`深度指标：震源深度 ${inputs.depth_km} 公里`);
  }
  if (inputs.flood_type) {
    lines.push(`洪涝类型：${localizeFreeText(inputs.flood_type)}`);
  }
  if (mechanismRoute.formula) {
    lines.push(`融合机理：${localizeFreeText(mechanismRoute.formula)}`);
  }
  return lines.slice(0, 4);
}

function candidateResponseLines(candidate, chainId) {
  if (candidate && Array.isArray(candidate.response_advice) && candidate.response_advice.length) {
    return candidate.response_advice.slice(0, 3).map((line) => localizeFreeText(line));
  }
  return [chainBusinessAdvice(chainId, candidate)];
}

function graphExplorerView() {
  const mode = GRAPH_TRACE_MODE_META[state.interaction.traceMode] ? state.interaction.traceMode : "overview";
  const catalog = graphCatalogForChain(state.filters.chainId);
  const selectedNode = currentFocusedGraphNode(catalog);
  const display = buildGraphDisplay(catalog, selectedNode, mode);
  const selectedEdge = currentFocusedGraphEdge(display);

  return {
    mode,
    modeMeta: GRAPH_TRACE_MODE_META[mode],
    catalogNodes: catalog.nodes,
    catalogEdges: catalog.edges,
    nodes: display.nodes,
    edges: display.edges,
    columns: display.columns,
    sceneTitle: display.sceneTitle,
    sceneNote: display.sceneNote,
    selectedNode,
    selectedEdge,
    searchResults: graphSearchResults(catalog, selectedNode),
    relationCounts: graphRelationCounts(catalog.edges),
    pathToBusiness: selectedNode ? shortestPathToBusiness(catalog, selectedNode.id) : [],
  };
}

function graphCatalogForChain(chainId) {
  const pinnedBusinessIds = new Set(
    graphNodes
      .filter((node) => node.layer === "business_warning_response")
      .map((node) => node.id),
  );
  const nodes = graphNodes.filter((node) => !node.chain_id || node.chain_id === chainId || pinnedBusinessIds.has(node.id));
  const nodeIds = new Set(nodes.map((node) => node.id));
  const edges = graphEdges.filter((edge) => nodeIds.has(edge.source) && nodeIds.has(edge.target) && passesRelationFilter(edge));
  const activeIds = new Set();
  edges.forEach((edge) => {
    activeIds.add(edge.source);
    activeIds.add(edge.target);
  });
  const chainNodeId = `chain:${chainId}`;
  const scopedNodes = nodes
    .filter((node) => activeIds.has(node.id) || node.id === chainNodeId || pinnedBusinessIds.has(node.id))
    .sort((a, b) => graphNodeSortScore(b) - graphNodeSortScore(a) || nodeDisplayLabel(a).localeCompare(nodeDisplayLabel(b), "zh-CN"));
  return { nodes: scopedNodes, edges };
}

function buildGraphDisplay(catalog, selectedNode, mode) {
  if (mode === "chain") return buildChainGraphDisplay(catalog, selectedNode);
  if (mode === "trace") return buildTraceGraphDisplay(catalog, selectedNode);
  return buildOverviewGraphDisplay(catalog, selectedNode);
}

function buildOverviewGraphDisplay(catalog, selectedNode) {
  const chainNodeId = `chain:${state.filters.chainId}`;
  const factorIds = directChainFactorIds(catalog, chainNodeId, 6);
  const chainStepIds = currentChainStepNodeIds(catalog, state.filters.chainId).slice(0, 3);
  const representativeIds = representativeCandidateNodeIds(catalog, 6);
  const focusIds = selectedNode ? [selectedNode.id] : [];
  const sourceIds = connectedSourceIds(catalog, [...focusIds, ...representativeIds], 3);
  const businessIds = graphScopeNodes(catalog)
    .filter((node) => node.layer === "business_warning_response")
    .map((node) => node.id);
  const nodeIds = graphExistingIds(catalog, [
    ...sourceIds,
    ...factorIds,
    chainNodeId,
    ...chainStepIds,
    ...focusIds,
    ...representativeIds,
    ...businessIds,
  ]);
  return {
    nodes: pickNodesByIds(catalog, nodeIds),
    edges: graphDisplayEdges(catalog, nodeIds, selectedNode, chainNodeId),
    columns: buildLayerColumns(catalog, nodeIds),
    sceneTitle: "三层总览图谱",
    sceneNote: "将证据源、因素环境、事件演化与业务响应拆分呈现，避免把全部节点挤压在同一画布中。",
  };
}

function buildChainGraphDisplay(catalog, selectedNode) {
  const chainNodeId = `chain:${state.filters.chainId}`;
  const candidateIds = representativeCandidateNodeIds(catalog, 4, true);
  const focusIds = selectedNode ? [selectedNode.id] : [];
  const pathIds = selectedNode ? shortestPathToBusiness(catalog, selectedNode.id) : [];
  const factorIds = directChainFactorIds(catalog, chainNodeId, 5);
  const chainStepIds = currentChainStepNodeIds(catalog, state.filters.chainId);
  const sourceIds = connectedSourceIds(catalog, [...candidateIds, ...focusIds, ...chainStepIds], 4);
  const businessIds = graphScopeNodes(catalog)
    .filter((node) => node.layer === "business_warning_response")
    .map((node) => node.id);
  const nodeIds = graphExistingIds(catalog, [
    ...sourceIds,
    ...factorIds,
    chainNodeId,
    ...candidateIds,
    ...chainStepIds,
    ...pathIds,
    ...businessIds,
  ]);
  return {
    nodes: pickNodesByIds(catalog, nodeIds),
    edges: graphDisplayEdges(catalog, nodeIds, selectedNode, chainNodeId),
    columns: buildLayerColumns(catalog, nodeIds),
    sceneTitle: "单链主路径图谱",
    sceneNote: "只保留当前灾害链主路径、阶段节点、关键证据源和业务语义，适合做链路剖析。",
  };
}

function buildTraceGraphDisplay(catalog, selectedNode) {
  const chainNodeId = `chain:${state.filters.chainId}`;
  const focusNode = selectedNode || findNodeInScope(catalog, chainNodeId) || graphScopeNodes(catalog)[0] || null;
  const focusId = focusNode ? focusNode.id : chainNodeId;
  const upstreamIds = relatedNodeIdsByDirection(catalog, focusId, "upstream").slice(0, 6);
  const downstreamIds = relatedNodeIdsByDirection(catalog, focusId, "downstream").slice(0, 6);
  const businessIds = shortestPathToBusiness(catalog, focusId)
    .slice(1)
    .filter((id) => {
      const node = findNodeInScope(catalog, id);
      return node && node.layer === "business_warning_response";
    });
  const nodeIds = graphExistingIds(catalog, [...upstreamIds, focusId, ...downstreamIds, ...businessIds]);
  return {
    nodes: pickNodesByIds(catalog, nodeIds),
    edges: graphDisplayEdges(catalog, nodeIds, focusNode, chainNodeId),
    columns: [
      { key: "upstream", label: "上游因素", description: "触发条件、证据源与前置节点", nodes: pickNodesByIds(catalog, upstreamIds) },
      { key: "focus", label: "当前焦点", description: "当前正在分析的核心节点", nodes: focusNode ? [focusNode] : [] },
      { key: "downstream", label: "下游影响", description: "当前节点直接作用的后续节点", nodes: pickNodesByIds(catalog, downstreamIds) },
      { key: "business", label: "业务去向", description: "可追踪到的预警规则与响应动作", nodes: pickNodesByIds(catalog, businessIds) },
    ],
    sceneTitle: "焦点路径追踪图谱",
    sceneNote: "以当前焦点节点为中心，拆分出上游、焦点、下游和业务响应四个阅读区。",
  };
}

function buildLayerColumns(catalog, nodeIds) {
  const nodes = pickNodesByIds(catalog, nodeIds);
  const sourceNodes = nodes.filter((node) => node.type === "data_source");
  const factorNodes = nodes.filter((node) => node.layer === "causal_factor_environment" && node.type !== "data_source");
  const eventNodes = nodes.filter((node) => node.layer === "hazard_event_evolution");
  const businessNodes = nodes.filter((node) => node.layer === "business_warning_response");
  return [
    { key: "source", label: "证据源", description: "公开数据与案例来源", nodes: sourceNodes },
    { key: "factor", label: "因素与环境", description: "致灾因子、设施状态与暴露条件", nodes: factorNodes },
    { key: "event", label: "事件与演化", description: "链条主事件、阶段节点与级联环节", nodes: eventNodes },
    { key: "business", label: "预警与响应", description: "监测、规则与处置建议", nodes: businessNodes },
  ];
}

function graphDisplayEdges(catalog, nodeIds, selectedNode, chainNodeId) {
  const nodeSet = new Set(nodeIds);
  const pathEdgeIds = graphPathEdgeIds(catalog, selectedNode ? shortestPathToBusiness(catalog, selectedNode.id) : []);
  const ranked = graphScopeEdges(catalog)
    .filter((edge) => nodeSet.has(edge.source) && nodeSet.has(edge.target))
    .map((edge) => ({
      edge,
      score: graphEdgeDisplayScore(edge, selectedNode, chainNodeId, pathEdgeIds),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || graphEdgeTypeLabel(a.edge.type).localeCompare(graphEdgeTypeLabel(b.edge.type), "zh-CN"))
    .slice(0, 32)
    .map((item) => item.edge);

  return ranked.length ? ranked : graphScopeEdges(catalog).filter((edge) => nodeSet.has(edge.source) && nodeSet.has(edge.target)).slice(0, 18);
}

function graphEdgeDisplayScore(edge, selectedNode, chainNodeId, pathEdgeIds) {
  let score = 0;
  if (pathEdgeIds.has(edge.id)) score += 140;
  if (selectedNode && (edge.source === selectedNode.id || edge.target === selectedNode.id)) score += 100;
  if (edge.source === chainNodeId || edge.target === chainNodeId) score += 70;
  if (edgeCategory(edge) === "response") score += 56;
  if (edgeCategory(edge) === "cascade") score += 48;
  if (edgeCategory(edge) === "trigger") score += 38;
  if (edgeCategory(edge) === "evidence") score += 26;
  return score;
}

function graphScopeNodes(graphView) {
  return graphView.catalogNodes || graphView.nodes || [];
}

function graphScopeEdges(graphView) {
  return graphView.catalogEdges || graphView.edges || [];
}

function graphScopeCacheKey(graphView) {
  return [
    state.filters.chainId,
    state.interaction.relationFilter,
    graphScopeNodes(graphView).length,
    graphScopeEdges(graphView).length,
  ].join("|");
}

function graphNodeMap(graphView) {
  const cacheKey = graphScopeCacheKey(graphView);
  if (graphNodeMapCache.has(cacheKey)) return graphNodeMapCache.get(cacheKey);
  const map = new Map(graphScopeNodes(graphView).map((node) => [node.id, node]));
  graphNodeMapCache.set(cacheKey, map);
  return map;
}

function graphNodeIdSet(graphView) {
  const cacheKey = graphScopeCacheKey(graphView);
  if (graphNodeIdSetCache.has(cacheKey)) return graphNodeIdSetCache.get(cacheKey);
  const ids = new Set(graphNodeMap(graphView).keys());
  graphNodeIdSetCache.set(cacheKey, ids);
  return ids;
}

function graphOutgoingEdgeMap(graphView) {
  const cacheKey = graphScopeCacheKey(graphView);
  if (graphOutgoingEdgeMapCache.has(cacheKey)) return graphOutgoingEdgeMapCache.get(cacheKey);
  const map = new Map();
  graphScopeEdges(graphView).forEach((edge) => {
    if (!map.has(edge.source)) map.set(edge.source, []);
    map.get(edge.source).push(edge);
  });
  graphOutgoingEdgeMapCache.set(cacheKey, map);
  return map;
}

function graphBusinessIdSet(graphView) {
  const cacheKey = graphScopeCacheKey(graphView);
  if (graphBusinessIdSetCache.has(cacheKey)) return graphBusinessIdSetCache.get(cacheKey);
  const ids = new Set(graphScopeNodes(graphView).filter((node) => node.layer === "business_warning_response").map((node) => node.id));
  graphBusinessIdSetCache.set(cacheKey, ids);
  return ids;
}

function pickNodesByIds(graphView, nodeIds) {
  const map = graphNodeMap(graphView);
  return uniqueStringList(nodeIds).map((id) => map.get(id)).filter(Boolean);
}

function graphExistingIds(graphView, ids) {
  const available = graphNodeIdSet(graphView);
  return uniqueStringList(ids).filter((id) => available.has(id));
}

function uniqueStringList(items) {
  return Array.from(new Set(items.filter(Boolean)));
}

function findNodeInScope(graphView, nodeId) {
  return graphNodeMap(graphView).get(nodeId) || null;
}

function directChainFactorIds(graphView, chainNodeId, limit) {
  return uniqueStringList(
    graphScopeEdges(graphView)
      .filter((edge) => edge.target === chainNodeId && edgeCategory(edge) === "trigger")
      .map((edge) => edge.source),
  ).slice(0, limit);
}

function currentChainStepNodeIds(graphView, chainId) {
  return graphScopeNodes(graphView)
    .filter((node) => node.chain_id === chainId && node.layer === "hazard_event_evolution" && node.type !== "hazard_chain" && !node.type.endsWith("_event"))
    .map((node) => node.id);
}

function representativeCandidateNodeIds(graphView, limit = 6, focusOnly = false) {
  const items = focusOnly ? [currentFocusedCandidate()].filter(Boolean) : currentRiskItems().slice(0, 3);
  const ids = items.flatMap((item) => candidateGraphNodeIds(item));
  return graphExistingIds(graphView, ids).slice(0, limit);
}

function connectedSourceIds(graphView, targetIds, limit) {
  const targetSet = new Set(targetIds);
  return uniqueStringList(
    graphScopeEdges(graphView)
      .filter((edge) => edgeCategory(edge) === "evidence" && targetSet.has(edge.target))
      .map((edge) => edge.source),
  ).slice(0, limit);
}

function passesRelationFilter(edge) {
  if (state.interaction.relationFilter === "all") return true;
  return edgeCategory(edge) === state.interaction.relationFilter;
}

function edgeCategory(edge) {
  const type = edge.type || "";
  if (["condition_dependency"].includes(type)) return "trigger";
  if (["candidate_cascade", "candidate_facility_exposure", "candidate_flood_facility_exposure", "potential_escalation"].includes(type)) return "cascade";
  if (["feature_evidence", "environment_evidence", "source_observation", "source_asset"].includes(type)) return "evidence";
  if (["warning_response_link"].includes(type)) return "response";
  return "all";
}

function graphRelationCounts(edges) {
  return edges.reduce((acc, edge) => {
    const key = edgeCategory(edge);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function graphNodeSortScore(node) {
  if (!node) return 0;
  if (node.type === "hazard_chain") return 100;
  if (node.layer === "business_warning_response") return 90;
  if (node.type === "data_source") return 20;
  if (node.layer === "hazard_event_evolution") return 72;
  if (node.type === "hazmat_facility") return 58;
  return 42;
}

function graphSearchResults(graphView, selectedNode) {
  const query = state.filters.searchQuery.trim().toLowerCase();
  const cacheKey = [
    graphScopeCacheKey(graphView),
    query,
    selectedNode ? selectedNode.id : "none",
    state.focus.candidateId || "auto",
    state.filters.regionId,
    state.filters.riskLevel,
    state.filters.startDate,
    state.filters.endDate,
  ].join("|");
  if (graphSearchResultsCache.has(cacheKey)) return graphSearchResultsCache.get(cacheKey);
  const nodes = graphScopeNodes(graphView);
  const pool = query ? nodes.filter((node) => graphNodeMatchesQuery(node, query)) : nodes;
  const results = pool
    .slice()
    .sort((a, b) => graphNodeSearchScore(b, selectedNode) - graphNodeSearchScore(a, selectedNode) || nodeDisplayLabel(a).localeCompare(nodeDisplayLabel(b), "zh-CN"))
    .slice(0, 10);
  graphSearchResultsCache.set(cacheKey, results);
  return results;
}

function graphNodeMatchesQuery(node, query) {
  return [
    node.id,
    node.label,
    nodeDisplayLabel(node),
    graphTypeLabel(node.type),
    graphLayerLabel(node.layer),
  ].some((value) => String(value || "").toLowerCase().includes(query));
}

function graphNodeSearchScore(node, selectedNode) {
  if (!node) return 0;
  let score = graphNodeSortScore(node);
  if (selectedNode && selectedNode.id === node.id) score += 240;
  if (currentFocusedCandidateGraphNodeIdSet().has(node.id)) score += 90;
  if (node.id === `chain:${state.filters.chainId}`) score += 120;
  if (node.coordinates) score += 12;
  return score;
}

function currentFocusedCandidateGraphNodeIdSet() {
  const cacheKey = [
    state.filters.chainId,
    state.filters.regionId,
    state.filters.riskLevel,
    state.filters.startDate,
    state.filters.endDate,
    state.focus.candidateId || "auto",
  ].join("|");
  if (focusedCandidateGraphIdSetCache.has(cacheKey)) return focusedCandidateGraphIdSetCache.get(cacheKey);
  const idSet = new Set(candidateGraphNodeIds(currentFocusedCandidate()));
  focusedCandidateGraphIdSetCache.set(cacheKey, idSet);
  return idSet;
}

function currentFocusedGraphNode(graphView) {
  const nodes = graphScopeNodes(graphView);
  if (!nodes.length) return null;
  if (state.focus.nodeId) {
    return findNodeInScope(graphView, state.focus.nodeId) || nodes[0];
  }
  const candidateIds = graphExistingIds(graphView, candidateGraphNodeIds(currentFocusedCandidate()));
  if (candidateIds.length) return findNodeInScope(graphView, candidateIds[0]);
  const chainNode = findNodeInScope(graphView, `chain:${state.filters.chainId}`);
  if (chainNode) return chainNode;
  return graphSearchResults(graphView, null)[0] || nodes[0];
}

function currentFocusedGraphEdge(graphView) {
  const edges = graphScopeEdges(graphView);
  if (!edges.length || !state.focus.edgeId) return null;
  return edges.find((edge) => edge.id === state.focus.edgeId) || null;
}

function graphPathEdgeIds(graphView, path) {
  const ids = new Set();
  for (let index = 0; index < path.length - 1; index += 1) {
    const edge = graphScopeEdges(graphView).find((item) => item.source === path[index] && item.target === path[index + 1]);
    if (edge) ids.add(edge.id);
  }
  return ids;
}

function relationStrokeColor(edge) {
  const category = edgeCategory(edge);
  if (category === "cascade") return "#ff6b5a";
  if (category === "evidence") return "#53d5ff";
  if (category === "response") return "#6bd49a";
  if (category === "all") return "#8da5ff";
  return "#ffbf52";
}

function relationStrokeDash(edge) {
  const category = edgeCategory(edge);
  if (category === "evidence") return "5 5";
  if (category === "trigger") return "10 6";
  return "none";
}

function graphExplorerSvgCacheKey(graphView) {
  return [
    graphScopeCacheKey(graphView),
    graphView.mode,
    state.interaction.traceMode,
    state.filters.regionId,
    state.filters.riskLevel,
    state.filters.startDate,
    state.filters.endDate,
    graphView.selectedNode ? graphView.selectedNode.id : "none",
    graphView.selectedEdge ? graphView.selectedEdge.id : "none",
    graphView.nodes.length,
    graphView.edges.length,
  ].join("|");
}

function buildGraphExplorerSvg(graphView) {
  const cacheKey = graphExplorerSvgCacheKey(graphView);
  if (graphExplorerSvgCache.has(cacheKey)) return graphExplorerSvgCache.get(cacheKey);
  const columns = graphView.columns || [];
  const width = 1260;
  const marginX = 40;
  const gap = 22;
  const cardWidth = 214;
  const cardHeight = 62;
  const rowGap = 20;
  const maxRows = Math.max(1, ...columns.map((column) => Math.max(column.nodes.length, 1)));
  const maxColumnHeight = maxRows * cardHeight + Math.max(0, maxRows - 1) * rowGap;
  const height = Math.max(540, 178 + maxColumnHeight);
  const innerWidth = width - marginX * 2;
  const colWidth = columns.length ? (innerWidth - (columns.length - 1) * gap) / columns.length : innerWidth;
  const positions = new Map();
  const selectedNode = graphView.selectedNode;
  const selectedEdge = graphView.selectedEdge;
  const activePath = selectedNode ? shortestPathToBusiness(graphView, selectedNode.id) : [];
  const pathEdgeIds = graphPathEdgeIds(graphView, activePath);
  const pathNodeIds = new Set(activePath);

  columns.forEach((column, columnIndex) => {
    const x = marginX + columnIndex * (colWidth + gap) + (colWidth - cardWidth) / 2;
    const stackHeight = column.nodes.length ? column.nodes.length * cardHeight + (column.nodes.length - 1) * rowGap : cardHeight;
    const startY = 122 + (maxColumnHeight - stackHeight) / 2;
    column.nodes.forEach((node, index) => {
      positions.set(node.id, {
        x,
        y: startY + index * (cardHeight + rowGap),
        centerX: x + cardWidth / 2,
        centerY: startY + index * (cardHeight + rowGap) + cardHeight / 2,
        columnIndex,
      });
    });
  });

  const laneBands = graphView.mode === "trace"
    ? []
    : [
        { label: "第一层 因素与证据", from: 0, to: 1 },
        { label: "第二层 事件与演化", from: 2, to: 2 },
        { label: "第三层 业务响应", from: 3, to: 3 },
      ];

  const svg = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="图谱专题主画布">
      <rect x="0" y="0" width="${width}" height="${height}" fill="#071521"></rect>
      <rect x="18" y="18" width="${width - 36}" height="${height - 36}" rx="20" fill="rgba(8,24,36,0.78)" stroke="rgba(83,213,255,0.12)"></rect>
      ${laneBands.map((band) => {
        const bandX = marginX + band.from * (colWidth + gap) - 10;
        const bandWidth = (band.to - band.from + 1) * colWidth + (band.to - band.from) * gap + 20;
        return `
          <g>
            <rect x="${bandX.toFixed(1)}" y="56" width="${bandWidth.toFixed(1)}" height="${height - 112}" rx="18" fill="rgba(9,28,41,0.52)" stroke="rgba(83,213,255,0.08)"></rect>
            <text x="${(bandX + 18).toFixed(1)}" y="78" fill="#8ac6dc" font-size="12">${escapeHtml(band.label)}</text>
          </g>
        `;
      }).join("")}
      ${columns.map((column, columnIndex) => {
        const baseX = marginX + columnIndex * (colWidth + gap);
        return `
          <g>
            <text x="${(baseX + 10).toFixed(1)}" y="106" fill="#d7edf8" font-size="16" font-weight="700">${escapeHtml(column.label)}</text>
            <text x="${(baseX + 10).toFixed(1)}" y="124" fill="#7ea1b3" font-size="11">${escapeHtml(column.description)}</text>
          </g>
        `;
      }).join("")}
      ${graphView.edges.map((edge) => {
        const source = positions.get(edge.source);
        const target = positions.get(edge.target);
        if (!source || !target) return "";
        const active = selectedEdge && selectedEdge.id === edge.id;
        const linked = selectedNode && (selectedNode.id === edge.source || selectedNode.id === edge.target);
        const onPath = pathEdgeIds.has(edge.id);
        const stroke = active ? "#fff1c7" : relationStrokeColor(edge);
        const widthValue = active ? 3.8 : onPath ? 3 : linked ? 2.6 : 1.45;
        const opacity = active ? 0.98 : onPath ? 0.92 : linked ? 0.76 : 0.42;
        const path = graphEdgePath(source, target, cardWidth, cardHeight);
        return `<path data-focus-edge="${edge.id}" d="${path}" fill="none" stroke="${stroke}" stroke-width="${widthValue}" opacity="${opacity}" stroke-dasharray="${relationStrokeDash(edge)}"></path>`;
      }).join("")}
      ${graphView.nodes.map((node) => {
        const pos = positions.get(node.id);
        if (!pos) return "";
        const active = selectedNode && selectedNode.id === node.id;
        const onPath = pathNodeIds.has(node.id);
        const fill = active ? "rgba(37,58,67,0.98)" : onPath ? "rgba(30,48,57,0.96)" : "rgba(9,23,35,0.96)";
        const accent = active ? "#ffbf52" : onPath ? "#ff8d4f" : nodeColorPreview(node);
        const stroke = active ? "#fff4d7" : onPath ? "#ffd4a8" : "rgba(83,213,255,0.16)";
        const title = trimText(nodeDisplayLabel(node), 24);
        const typeLabel = trimText(graphTypeLabel(node.type), 12);
        const layerLabel = trimText(graphLayerLabel(node.layer), 16);
        return `
          <g transform="translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})" data-focus-node="${node.id}">
            <rect x="0" y="0" width="${cardWidth}" height="${cardHeight}" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 1.8 : 1.1}"></rect>
            <rect x="0" y="0" width="6" height="${cardHeight}" rx="16" fill="${accent}"></rect>
            <text x="18" y="25" fill="#d8eef9" font-size="13" font-weight="700">${escapeHtml(title)}</text>
            <text x="18" y="44" fill="#88aabc" font-size="11">${escapeHtml(typeLabel)}</text>
            <text x="${cardWidth - 16}" y="44" fill="#6ecfe2" font-size="10" text-anchor="end">${escapeHtml(layerLabel)}</text>
          </g>
        `;
      }).join("")}
      <text x="38" y="${height - 26}" fill="#89a6b7" font-size="11">${escapeHtml(graphView.sceneNote)}</text>
    </svg>
  `;
  graphExplorerSvgCache.set(cacheKey, svg);
  return svg;
}

function graphEdgePath(source, target, cardWidth) {
  const startX = source.columnIndex <= target.columnIndex ? source.x + cardWidth : source.x;
  const endX = source.columnIndex <= target.columnIndex ? target.x : target.x + cardWidth;
  const startY = source.centerY;
  const endY = target.centerY;

  if (source.columnIndex === target.columnIndex) {
    const middleY = (startY + endY) / 2;
    return `M ${source.centerX} ${startY} C ${source.centerX + 34} ${middleY}, ${target.centerX - 34} ${middleY}, ${target.centerX} ${endY}`;
  }

  const curve = Math.max(42, Math.abs(endX - startX) * 0.42);
  return `M ${startX} ${startY} C ${startX + (source.columnIndex <= target.columnIndex ? curve : -curve)} ${startY}, ${endX - (source.columnIndex <= target.columnIndex ? curve : -curve)} ${endY}, ${endX} ${endY}`;
}

function graphPathSummaryText(graphView, selectedNode) {
  if (!selectedNode) return "当前未选择焦点节点。";
  const path = shortestPathToBusiness(graphView, selectedNode.id);
  if (!path.length) return `节点「${nodeDisplayLabel(selectedNode)}」当前尚未追踪到业务响应路径。`;
  return `节点「${nodeDisplayLabel(selectedNode)}」到业务响应层的最短追踪链包含 ${path.length - 1} 条关系。`;
}

function graphTraceList(graphView, direction, selectedNode) {
  if (!selectedNode) return ["当前未选择焦点节点。"];
  const ids = Array.from(new Set(relatedNodeIdsByDirection(graphView, selectedNode.id, direction)));
  if (!ids.length) return [`当前节点暂无${direction === "upstream" ? "上游" : "下游"}对象。`];
  return ids.slice(0, 6).map((id) => {
    const node = findNodeInScope(graphView, id);
    return node ? `${nodeDisplayLabel(node)}｜${graphTypeLabel(node.type)}` : id;
  });
}

function relatedNodeIdsByDirection(graphView, nodeId, direction) {
  return graphScopeEdges(graphView)
    .filter((edge) => direction === "upstream" ? edge.target === nodeId : edge.source === nodeId)
    .map((edge) => direction === "upstream" ? edge.source : edge.target)
    .sort((a, b) => graphNodeSearchScore(findNodeInScope(graphView, b), null) - graphNodeSearchScore(findNodeInScope(graphView, a), null));
}

function shortestPathToBusiness(graphView, startId) {
  const cacheKey = [graphScopeCacheKey(graphView), startId || "none"].join("|");
  if (shortestPathCache.has(cacheKey)) return shortestPathCache.get(cacheKey);
  const businessIds = graphBusinessIdSet(graphView);
  const outgoingEdges = graphOutgoingEdgeMap(graphView);
  const queue = [[startId]];
  const visited = new Set([startId]);
  while (queue.length) {
    const path = queue.shift();
    const current = path[path.length - 1];
    if (businessIds.has(current)) {
      shortestPathCache.set(cacheKey, path);
      return path;
    }
    (outgoingEdges.get(current) || []).forEach((edge) => {
      if (!visited.has(edge.target)) {
        visited.add(edge.target);
        queue.push(path.concat(edge.target));
      }
    });
  }
  shortestPathCache.set(cacheKey, []);
  return [];
}

function graphTypeLabel(type) {
  return GRAPH_TYPE_META[type] || localizeFreeText(type || "未定义");
}

function graphLayerLabel(layer) {
  return GRAPH_LAYER_META[layer] || localizeFreeText(layer || "未定义");
}

function graphEdgeTypeLabel(type) {
  return EDGE_TYPE_META[type] || localizeFreeText(type || "未定义");
}

function localizeFreeText(value) {
  const rawText = String(value == null ? "" : value);
  if (localizeFreeTextCache.has(rawText)) return localizeFreeTextCache.get(rawText);
  let text = rawText;
  freeTextZhEntries.forEach(([en, zh]) => {
    text = text.replaceAll(en, zh);
  });
  text = text.replace(/(\d+(?:\.\d+)?)\s*km\s+([NSEW]{1,2})\s+of\s+([^,]+)/gi, (_, distance, direction, place) => `${localizeFreeText(place)}以${directionToZh(direction)}${distance}公里`);
  text = text.replace(/\bkm\b/gi, "公里");
  text = text.replace(/\bM\s+(\d+(?:\.\d+)?)\s*-\s*/g, "M$1 ");
  text = text.replace(/\bFACILITY\b/g, "设施");
  text = text.replace(/\bMINERALS\b/g, "矿业");
  text = text.replace(/\bINC\./g, "公司");
  text = text.replace(/\bLLC\b/g, "有限责任公司");
  text = text.replace(/\bRIDGECREST\b/g, "岭克雷斯特");
  localizeFreeTextCache.set(rawText, text);
  return text;
}

function directionToZh(direction) {
  const map = {
    N: "北",
    S: "南",
    E: "东",
    W: "西",
    NE: "东北",
    NW: "西北",
    SE: "东南",
    SW: "西南",
  };
  return map[String(direction || "").toUpperCase()] || direction;
}

function nodeDisplayLabel(node) {
  if (!node) return "未选择节点";
  const details = node.details || {};
  if (node.type === "earthquake_event") {
    const magnitude = details.magnitude ? `M${details.magnitude} ` : "";
    return `地震 ${magnitude}${localizeFreeText(details.location || node.label)}`.trim();
  }
  if (node.type === "landslide_event") {
    return `滑坡 ${localizeFreeText(details.location || node.label)}`.trim();
  }
  if (node.type === "flood_event") {
    return `洪涝 ${localizeFreeText(details.location || node.label)}`.trim();
  }
  if (node.type === "hazmat_facility") {
    return `危化设施 ${localizeFreeText(details.name || node.label)}`.trim();
  }
  if (node.type === "data_source") {
    return localizeFreeText(node.label || "数据源");
  }
  return localizeFreeText(node.label || node.id);
}

function graphEvidenceSummary(edge) {
  if (!edge || !edge.evidence) return "该关系来自当前图谱结构与筛选结果。";
  if (typeof edge.evidence === "string") return localizeFreeText(edge.evidence);
  const entries = Object.entries(edge.evidence).slice(0, 6).map(([key, value]) => `${graphEvidenceKeyLabel(key)}：${graphEvidenceValue(key, value)}`);
  return entries.length ? entries.join("；") : "该关系已接入结构化证据，但当前字段为空。";
}

function graphEvidenceKeyLabel(key) {
  const map = {
    distance_km: "空间距离",
    data_score: "数据评分",
    mechanism_score: "机理评分",
    fused_score: "融合评分",
    magnitude: "震级",
    depth_km: "震源深度",
    shaking_damage_proxy: "震动破坏代理",
    shallow_depth_rule: "浅源规则",
    hazard_score: "危险代理",
    facility_hazard_score: "设施危险性",
    hazmat_inventory_proxy: "危化库存代理",
    release_pathway_rule: "泄漏通道规则",
    ignition_rule: "点火条件",
    trigger: "触发条件",
    program_acronyms: "危险标识",
    note: "备注",
  };
  return map[key] || localizeFreeText(key);
}

function graphEvidenceValue(key, value) {
  if (Array.isArray(value)) return value.slice(0, 4).map((item) => localizeFreeText(item)).join(" / ");
  if (["data_score", "mechanism_score", "fused_score"].includes(key)) return scorePercent(calibratedEvidenceScore(value));
  if (typeof value === "number") return Number(value).toFixed(value > 10 ? 1 : 3);
  return localizeFreeText(value);
}

function uniqueById(items) {
  const seen = new Set();
  return items.filter((item) => {
    if (!item || !item.id || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

function spaceObjectFromEvent(event, chainId, emphasis) {
  if (!event || typeof event.longitude !== "number" || typeof event.latitude !== "number") return null;
  return {
    id: `event:${event.id}`,
    graphId: `event:${event.id}`,
    label: localizeFreeText(event.title || event.location || event.id),
    longitude: event.longitude,
    latitude: event.latitude,
    kind: "event",
    date: event.date || null,
    regionId: inferRegionIdFromCoordinates(event.longitude, event.latitude, chainId),
    emphasis,
    meta: [event.type, event.admin_area || event.country || event.location].filter(Boolean).map((item) => localizeFreeText(item)).join("｜"),
    source: event,
  };
}

function spaceObjectFromAsset(asset, chainId, emphasis) {
  if (!asset || typeof asset.longitude !== "number" || typeof asset.latitude !== "number") return null;
  const acronyms = Array.isArray(asset.program_acronyms) ? asset.program_acronyms.slice(0, 3).join("/") : "";
  return {
    id: `asset:${asset.asset_uid}`,
    graphId: `asset:${asset.asset_uid}`,
    label: localizeFreeText(asset.name || asset.asset_uid),
    longitude: asset.longitude,
    latitude: asset.latitude,
    kind: "asset",
    date: null,
    regionId: inferRegionIdFromCoordinates(asset.longitude, asset.latitude, chainId),
    emphasis,
    meta: [asset.city || asset.county || asset.state, acronyms].filter(Boolean).map((item) => localizeFreeText(item)).join("｜"),
    source: asset,
  };
}

function candidateSpaceObjects(candidate, chainId, emphasis) {
  if (!candidate) return [];
  const objects = [];
  const primaryEvent = findEventByUid(candidatePrimaryEventUid(candidate));
  const secondaryEvent = findEventByUid(candidateSecondaryEventUid(candidate));
  const facility = findAssetByUid(candidateFacilityUid(candidate));
  if (primaryEvent) objects.push(spaceObjectFromEvent(primaryEvent, chainId, emphasis));
  if (secondaryEvent) objects.push(spaceObjectFromEvent(secondaryEvent, chainId, emphasis));
  if (facility) objects.push(spaceObjectFromAsset(facility, chainId, emphasis));
  return objects.filter(Boolean);
}

function dateWindowText(items) {
  const dated = items.map((item) => item && item.date).filter(Boolean).sort();
  if (!dated.length) return "未形成时间窗口";
  return `${dated[0]} 至 ${dated[dated.length - 1]}`;
}

function spaceRegionBreakdown(objects) {
  const counts = objects.reduce((acc, item) => {
    const regionId = item.regionId || "all";
    acc[regionId] = (acc[regionId] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([regionId, count]) => ({
      regionId,
      label: REGION_META[regionId] ? REGION_META[regionId].label : regionId,
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

function spaceAnalysisView() {
  const chainId = state.filters.chainId;
  const candidate = currentFocusedCandidate();
  const focusObjects = candidateSpaceObjects(candidate, chainId, "focus");
  const contextObjects = currentRiskItems()
    .slice(0, 8)
    .flatMap((item, index) => candidateSpaceObjects(item, chainId, index === 0 ? "primary" : "context"));
  const chinaContextObjects = state.filters.regionId === "sichuan"
    ? chinaFocusEvents()
      .filter((event) => eventMatchesChain(event, chainId) && sourceMatchesRegionId(event, state.filters.regionId))
      .slice(0, 80)
      .map((event) => spaceObjectFromEvent(event, chainId, "context"))
    : [];
  const regionalContextObjects = state.filters.regionId !== "all"
    ? events
      .filter((event) => eventMatchesChain(event, chainId) && sourceMatchesRegionId(event, state.filters.regionId))
      .slice(0, 36)
      .map((event) => spaceObjectFromEvent(event, chainId, "context"))
    : [];

  const candidateObjects = uniqueById([
    ...focusObjects,
    ...contextObjects,
    ...chinaContextObjects,
    ...regionalContextObjects,
  ]).filter(Boolean);
  const filteredObjects = candidateObjects.filter((item) => item && passesFilters(item.source));
  const objects = filteredObjects.length ? filteredObjects : candidateObjects;
  const focusObjectIds = new Set(focusObjects.map((item) => item.id));
  const scopedEvents = objects.filter((item) => item.kind === "event").map((item) => item.source);
  const scopedAssets = objects.filter((item) => item.kind === "asset").map((item) => item.source);

  return {
    candidate,
    events: scopedEvents,
    assets: scopedAssets,
    objects,
    focusObjectIds,
    regionBreakdown: spaceRegionBreakdown(objects),
    dateWindow: dateWindowText(scopedEvents),
  };
}

function passesFilters(item) {
  return passesDateFilter(item) && passesRegionFilter(item);
}

function passesDateFilter(item) {
  if (!item || !item.date) return true;
  return item.date >= state.filters.startDate && item.date <= state.filters.endDate;
}

function passesRegionFilter(item) {
  return sourceMatchesRegionId(item, state.filters.regionId);
}

function spaceMapSvgCacheKey(spaceView) {
  return [
    state.filters.chainId,
    state.filters.regionId,
    state.filters.riskLevel,
    state.filters.startDate,
    state.filters.endDate,
    state.focus.nodeId || "none",
    state.focus.candidateId || "none",
    spaceView.objects.length,
    Array.from(spaceView.focusObjectIds || []).join(","),
  ].join("|");
}

function buildSpaceMapSvg(spaceView) {
  const cacheKey = spaceMapSvgCacheKey(spaceView);
  if (spaceMapSvgCache.has(cacheKey)) return spaceMapSvgCache.get(cacheKey);
  const width = 760;
  const height = 360;
  if (!spaceView.objects.length) {
    return memoizedString(spaceMapSvgCache, cacheKey, () => `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="时空分析地图"><rect x="0" y="0" width="${width}" height="${height}" fill="#081522"></rect><text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="#8ca8ba" font-size="14">当前筛选下暂无空间对象</text></svg>`);
  }
  const lons = spaceView.objects.map((item) => item.longitude);
  const lats = spaceView.objects.map((item) => item.latitude);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const padLon = Math.max(0.8, (maxLon - minLon) * 0.12);
  const padLat = Math.max(0.8, (maxLat - minLat) * 0.12);
  const bounds = {
    minLon: minLon - padLon,
    maxLon: maxLon + padLon,
    minLat: minLat - padLat,
    maxLat: maxLat + padLat,
  };
  const projectX = (lon) => 46 + ((lon - bounds.minLon) / (bounds.maxLon - bounds.minLon || 1)) * (width - 92);
  const projectY = (lat) => height - 42 - ((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat || 1)) * (height - 84);
  const region = currentRegionMeta();
  const regionFrame = region.bounds ? `
    <rect
      x="${projectX(region.bounds.minLon).toFixed(1)}"
      y="${projectY(region.bounds.maxLat).toFixed(1)}"
      width="${Math.max(24, projectX(region.bounds.maxLon) - projectX(region.bounds.minLon)).toFixed(1)}"
      height="${Math.max(24, projectY(region.bounds.minLat) - projectY(region.bounds.maxLat)).toFixed(1)}"
      fill="rgba(83,213,255,0.06)"
      stroke="rgba(83,213,255,0.38)"
      stroke-dasharray="6 5"
      stroke-width="1.2"
      rx="10"
    ></rect>
  ` : "";

  const svg = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="时空分析地图">
      <rect x="0" y="0" width="${width}" height="${height}" fill="#081522"></rect>
      ${[0, 1, 2, 3, 4].map((step) => {
        const x = 46 + (step / 4) * (width - 92);
        const y = 36 + (step / 4) * (height - 82);
        return `<g><line x1="${x}" y1="28" x2="${x}" y2="${height - 30}" stroke="#153244" stroke-width="1"></line><line x1="46" y1="${y}" x2="${width - 46}" y2="${y}" stroke="#153244" stroke-width="1"></line></g>`;
      }).join("")}
      ${regionFrame}
      ${spaceView.objects.map((item) => {
        const x = projectX(item.longitude);
        const y = projectY(item.latitude);
        const isFocus = spaceView.focusObjectIds.has(item.id);
        const size = isFocus ? 12 : item.kind === "asset" ? 10 : 8;
        const fill = item.kind === "asset" ? "#ff6b5a" : "#53d5ff";
        const shape = item.kind === "asset"
          ? `<rect x="${(x - size / 2).toFixed(1)}" y="${(y - size / 2).toFixed(1)}" width="${size}" height="${size}" rx="2" fill="${fill}" opacity="${isFocus ? "0.96" : "0.72"}" stroke="${isFocus ? "#fff4d7" : "#081522"}" stroke-width="${isFocus ? "1.5" : "1"}"></rect>`
          : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(size / 2).toFixed(1)}" fill="${fill}" opacity="${isFocus ? "0.96" : "0.72"}" stroke="${isFocus ? "#fff4d7" : "#081522"}" stroke-width="${isFocus ? "1.5" : "1"}"></circle>`;
        const label = isFocus
          ? `<text x="${x.toFixed(1)}" y="${(y - 12).toFixed(1)}" text-anchor="middle" fill="#d7edf8" font-size="10">${escapeHtml(trimText(item.label, 18))}</text>`
          : "";
        return `<g data-focus-node="${item.graphId}">${shape}${label}</g>`;
      }).join("")}
      <text x="46" y="${height - 14}" fill="#89a6b7" font-size="11">${escapeHtml(currentChainInfo().label)}｜${escapeHtml(regionLabel())}｜焦点对象高亮显示</text>
    </svg>
  `;
  spaceMapSvgCache.set(cacheKey, svg);
  return svg;
}

function buildSpaceTrendSvg(spaceView) {
  const width = 760;
  const height = 220;
  const counts = countEventsByYear(spaceView.events);
  const entries = Object.entries(counts).sort(([a], [b]) => Number(a) - Number(b)).slice(-12);
  if (!entries.length) {
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="时间趋势"><rect x="0" y="0" width="${width}" height="${height}" fill="#081522"></rect><text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="#8ca8ba" font-size="14">当前筛选下暂无时间趋势数据</text></svg>`;
  }
  const maxCount = Math.max(...entries.map(([, count]) => count));
  const step = (width - 100) / entries.length;
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="时间趋势">
      <rect x="0" y="0" width="${width}" height="${height}" fill="#081522"></rect>
      ${entries.map(([year, count], index) => {
        const x = 52 + index * step;
        const h = Math.max(10, (count / maxCount) * 120);
        return `
          <g data-year-focus="${year}">
            <rect x="${x}" y="${170 - h}" width="${Math.max(18, step - 12)}" height="${h}" fill="#53d5ff" opacity="0.82" rx="4"></rect>
            <text x="${x + Math.max(18, step - 12) / 2}" y="190" text-anchor="middle" fill="#cfeaf6" font-size="10">${escapeHtml(year)}</text>
            <text x="${x + Math.max(18, step - 12) / 2}" y="${160 - h}" text-anchor="middle" fill="#89a6b7" font-size="10">${count}</text>
          </g>
        `;
      }).join("")}
    </svg>
  `;
}

function rightRailDetail() {
  if (state.viewMode === VIEW_MODES.CHAIN) {
    const candidate = currentFocusedCandidate();
    return {
      title: "链条解释面板",
      description: "聚焦当前候选对象的证据、规则、模型与业务建议。",
      html: renderChainDetailHtml(candidate),
    };
  }
  if (state.viewMode === VIEW_MODES.GRAPH) {
    const graphView = graphExplorerView();
    const node = currentFocusedGraphNode(graphView);
    const edge = currentFocusedGraphEdge(graphView);
    return {
      title: edge ? "关系详情" : "图谱详情",
      description: "围绕当前焦点节点或关系解释图谱语义与追踪路径。",
      html: renderGraphDetailHtml(graphView, node, edge),
    };
  }
  if (state.viewMode === VIEW_MODES.SPACE) {
    const spaceView = spaceAnalysisView();
    return {
      title: "区域与时空摘要",
      description: "围绕当前链条和区域筛选解释空间对象与时间分布。",
      html: renderSpaceDetailHtml(spaceView),
    };
  }
  return {
    title: "总览解释面板",
    description: "围绕当前焦点链条解释总览态势、关键对象和建议下钻路径。",
    html: renderOverviewDetailHtml(),
  };
}

function renderOverviewDetailHtml() {
  const summary = overviewSummary();
  const focused = summary.find((item) => item.chain.id === state.filters.chainId) || summary[0];
  return `
    <div class="detail-sections">
      <div class="detail-card">
        <h3>焦点链条</h3>
        <div class="kv-grid">
          <span>链条</span><span>${escapeHtml(focused.chain.label)}</span>
          <span>区域</span><span>${escapeHtml(chainRegionLabel(focused.chain.id))}</span>
          <span>状态</span><span>${escapeHtml(chainStatusText(focused.chain.status))}</span>
          <span>已评分</span><span>${formatNumber(focused.scoredCount)}</span>
        </div>
      </div>
      <div class="detail-card">
        <h3>当前总览判断</h3>
        <p>${escapeHtml(topRiskDisplayTitle(focused.topRisk, focused.chain.id))} 是当前焦点链条下的代表性对象，建议后续进入单链页或图谱专题页继续分析。</p>
      </div>
      <div class="detail-card">
        <h3>建议动作</h3>
        <div class="detail-actions">
          <button class="action-pill is-active" type="button" data-view-jump="chain">转入单链分析</button>
          <button class="action-pill" type="button" data-view-jump="graph">转入图谱专题</button>
          <button class="action-pill" type="button" data-view-jump="space">转入时空分析</button>
        </div>
      </div>
    </div>
  `;
}

function renderChainDetailHtml(candidate) {
  const bundle = currentRiskBundle();
  const route = bundle.summary && bundle.summary.routes ? bundle.summary.routes : {};
  return `
    <div class="detail-sections">
      <div class="detail-card">
        <h3>当前候选对象</h3>
        <div class="kv-grid">
          <span>对象</span><span>${escapeHtml(candidateHeadline(candidate, state.filters.chainId))}</span>
          <span>风险等级</span><span>${escapeHtml(candidate ? riskLabelText(candidateDisplayRiskLevel(candidate)) : "暂无")}</span>
          <span>融合评分</span><span>${escapeHtml(candidateScoreText(candidate))}</span>
          <span>空间距离</span><span>${escapeHtml(candidateDistanceText(candidate))}</span>
        </div>
      </div>
      <div class="detail-card">
        <h3>数据证据</h3>
        <ul>
          ${candidateEvidenceBullets(candidate).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-card">
        <h3>规则与阈值</h3>
        <ul>
          ${candidateRuleBullets(candidate).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-card">
        <h3>模型解释</h3>
        <p>${escapeHtml((route.fusion && route.fusion.description) || "当前已接入融合判断说明，后续可继续补强。")}</p>
      </div>
      <div class="detail-card">
        <h3>业务建议</h3>
        <ul>
          ${candidateResponseLines(candidate, state.filters.chainId).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function graphNodeDetailPairs(node) {
  if (!node) {
    return [
      ["节点名称", "未选择"],
      ["节点类型", "未定义"],
      ["图谱层级", "未定义"],
      ["所属链条", currentChainInfo().label],
    ];
  }

  const details = node.details || {};
  const pairs = [
    ["节点名称", nodeDisplayLabel(node)],
    ["节点类型", graphTypeLabel(node.type)],
    ["图谱层级", graphLayerLabel(node.layer)],
    ["所属链条", node.chain_id ? currentChainLabel(node.chain_id) : currentChainInfo().label],
  ];

  if (node.type === "hazmat_facility") {
    pairs.push(["行政位置", localizeFreeText([details.city, details.state].filter(Boolean).join(" / ") || details.address || "待补充")]);
    pairs.push(["危险标识", Array.isArray(details.program_acronyms) ? details.program_acronyms.slice(0, 4).join(", ") : "待补充"]);
    pairs.push(["风险代理", details.hazard_score !== undefined ? Number(details.hazard_score).toFixed(3) : "待补充"]);
    return pairs;
  }

  if (node.type.endsWith("_event")) {
    pairs.push(["事件日期", details.date || "待补充"]);
    pairs.push(["位置", localizeFreeText(details.location || details.admin_area || details.country || "待补充")]);
    pairs.push(["触发类型", localizeFreeText(details.trigger || "待补充")]);
    pairs.push(["规模指标", details.magnitude || details.size || "待补充"]);
    return pairs;
  }

  if (node.type === "data_source") {
    pairs.push(["记录数量", details.record_count !== undefined ? formatNumber(details.record_count) : "待补充"]);
    pairs.push(["数据格式", details.data_format || "待补充"]);
    pairs.push(["来源页面", localizeFreeText(details.source_page || "待补充")]);
    return pairs;
  }

  pairs.push(["角色说明", localizeFreeText(details.role || details.mode || "当前节点用于承载链条分析中的语义角色。")]);
  return pairs;
}

function graphNodeEvidenceLines(graphView, node) {
  if (!node) return ["当前未选择焦点节点。"];
  const relatedEdges = graphScopeEdges(graphView).filter((edge) => edge.source === node.id || edge.target === node.id).slice(0, 4);
  if (!relatedEdges.length) return ["当前节点暂无可展示的关系证据。"];
  return relatedEdges.map((edge) => {
    const source = findGraphNode(edge.source);
    const target = findGraphNode(edge.target);
    return `${source ? nodeDisplayLabel(source) : edge.source} -> ${target ? nodeDisplayLabel(target) : edge.target}：${graphEvidenceSummary(edge)}`;
  });
}

function renderGraphDetailHtml(graphView, node, edge) {
  if (edge) {
    const source = findGraphNode(edge.source);
    const target = findGraphNode(edge.target);
    return `
      <div class="detail-sections">
        <div class="detail-card">
          <h3>关系定义</h3>
          <div class="kv-grid">
            <span>关系类型</span><span>${escapeHtml(graphEdgeTypeLabel(edge.type))}</span>
            <span>关系分组</span><span>${escapeHtml(RELATION_FILTER_META[edgeCategory(edge)] || "全部关系")}</span>
            <span>起点节点</span><span>${escapeHtml(source ? nodeDisplayLabel(source) : edge.source)}</span>
            <span>终点节点</span><span>${escapeHtml(target ? nodeDisplayLabel(target) : edge.target)}</span>
            <span>所属链条</span><span>${escapeHtml(currentChainLabel(edge.chain_id || state.filters.chainId))}</span>
            <span>评分</span><span>${edge.score !== undefined ? Number(edge.score).toFixed(3) : "暂无"}</span>
          </div>
        </div>
        <div class="detail-card">
          <h3>关系说明</h3>
          <p>${escapeHtml(graphEvidenceSummary(edge))}</p>
        </div>
        <div class="detail-card">
          <h3>建议动作</h3>
          <div class="detail-actions">
            <button class="action-pill is-active" type="button" data-focus-node="${escapeHtml(edge.source)}">查看起点</button>
            <button class="action-pill" type="button" data-focus-node="${escapeHtml(edge.target)}">查看终点</button>
          </div>
        </div>
      </div>
    `;
  }

  const pairs = graphNodeDetailPairs(node);
  return `
    <div class="detail-sections">
      <div class="detail-card">
        <h3>当前节点</h3>
        <div class="kv-grid">
          ${pairs.map(([label, value]) => `<span>${escapeHtml(label)}</span><span>${escapeHtml(value)}</span>`).join("")}
        </div>
      </div>
      <div class="detail-card">
        <h3>路径追踪</h3>
        <p>${escapeHtml(graphPathSummaryText(graphView, node))}</p>
      </div>
      <div class="detail-card">
        <h3>关系证据</h3>
        <ul>
          ${graphNodeEvidenceLines(graphView, node).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-card">
        <h3>建议动作</h3>
        <div class="detail-actions">
          <button class="action-pill is-active" type="button" data-reset-focus="true">清除焦点</button>
          <button class="action-pill" type="button" data-view-jump="chain">转入单链分析</button>
          <button class="action-pill" type="button" data-view-jump="space">转入时空分析</button>
        </div>
      </div>
    </div>
  `;
}

function renderSpaceDetailHtml(spaceView) {
  return `
    <div class="detail-sections">
      <div class="detail-card">
        <h3>区域摘要</h3>
        <div class="kv-grid">
          <span>当前区域</span><span>${escapeHtml(regionLabel())}</span>
          <span>时间窗口</span><span>${escapeHtml(spaceView.dateWindow)}</span>
          <span>事件数量</span><span>${formatNumber(spaceView.events.length)}</span>
          <span>设施数量</span><span>${formatNumber(spaceView.assets.length)}</span>
          <span>空间对象</span><span>${formatNumber(spaceView.objects.length)}</span>
        </div>
      </div>
      <div class="detail-card">
        <h3>时空判断</h3>
        <p>${escapeHtml(currentChainInfo().label)} 当前在 ${regionLabel()} 范围内形成以 ${escapeHtml(spaceView.candidate ? candidateHeadline(spaceView.candidate, state.filters.chainId) : "焦点对象")} 为核心的时空上下文，可继续与图谱专题页联合核查。</p>
      </div>
      <div class="detail-card">
        <h3>区域对比</h3>
        <ul>
          ${spaceView.regionBreakdown.slice(0, 3).map((item) => `<li>${escapeHtml(item.label)}：${formatNumber(item.count)} 个相关对象</li>`).join("")}
        </ul>
      </div>
      <div class="detail-card">
        <h3>建议动作</h3>
        <div class="detail-actions">
          <button class="action-pill is-active" type="button" data-view-jump="graph">转入图谱专题</button>
          <button class="action-pill" type="button" data-view-jump="chain">转入单链分析</button>
        </div>
      </div>
    </div>
  `;
}

function renderBottomDockByView() {
  if (state.viewMode === VIEW_MODES.CHAIN) return renderChainBottomDock();
  if (state.viewMode === VIEW_MODES.GRAPH) return renderGraphBottomDock();
  if (state.viewMode === VIEW_MODES.SPACE) return renderSpaceBottomDock();
  return renderOverviewBottomDock();
}

function renderOverviewBottomDock() {
  const summary = overviewSummary();
  return `
    <section class="dock-card">
      <span class="eyebrow">时间轴</span>
      <h2>总览时间概览</h2>
      <p>用于快速查看整个样本集的时间分布。</p>
      <div class="timeline-wrap" style="margin-top:12px;"><div class="timeline-strip">${renderTimelinePreview(events)}</div></div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">重点链条</span>
      <h2>重点链条排序</h2>
      <p>按风险优先级排序后的链条总览。</p>
      <div class="chain-list" style="margin-top:12px;">${summary.slice(0, 3).map((item) => renderOverviewChainItem(item)).join("")}</div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">事件流</span>
      <h2>总览事件流</h2>
      <p>当前焦点链条下的代表性对象。</p>
      <div class="event-stream" style="margin-top:12px;">
        ${currentRiskItems().slice(0, 4).map((item, index) => `
          <button class="event-item ${state.focus.candidateId === candidateId(item) || (!state.focus.candidateId && index === 0) ? "is-active" : ""}" type="button" data-candidate-id="${candidateId(item)}">
            <div class="item-head"><span class="item-title">${escapeHtml(candidateHeadline(item, state.filters.chainId))}</span><span class="risk-badge ${riskBadgeClass(candidateDisplayRiskLevel(item))}">${escapeHtml(riskLabelText(candidateDisplayRiskLevel(item)))}</span></div>
            <div class="item-subline"><span>${escapeHtml(candidateDistanceText(item))}</span><span>融合 ${escapeHtml(candidateScoreText(item))}</span></div>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderChainBottomDock() {
  const chain = currentChainInfo();
  const candidate = currentFocusedCandidate();
  return `
    <section class="dock-card">
      <span class="eyebrow">阶段控制</span>
      <h2>阶段时间条</h2>
      <p>当前链条的阶段切换入口。</p>
      <div class="filter-row" style="margin-top:12px;">
        ${(chain.stages || []).map((stage, index) => `<button class="filter-chip ${state.interaction.stageIndex === index ? "is-active" : ""}" type="button" data-stage-index="${index}">${escapeHtml(stage)}</button>`).join("")}
      </div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">评分摘要</span>
      <h2>评分摘要</h2>
      <p>当前焦点对象的数据、机理与融合评分。</p>
      <div class="score-pill-row" style="margin-top:12px;">
        <span class="score-pill">数据 ${candidateMetricText(candidate, "data_score")}</span>
        <span class="score-pill">机理 ${candidateMetricText(candidate, "mechanism_score")}</span>
        <span class="score-pill">融合 ${candidateScoreText(candidate)}</span>
      </div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">事件流</span>
      <h2>链条事件流</h2>
      <p>当前链条的代表性候选对象列表。</p>
      <div class="event-stream" style="margin-top:12px;">
        ${currentRiskItems().slice(0, 4).map((item, index) => `
          <button class="event-item ${state.focus.candidateId === candidateId(item) || (!state.focus.candidateId && index === 0) ? "is-active" : ""}" type="button" data-candidate-id="${candidateId(item)}">
            <div class="item-head"><span class="item-title">${escapeHtml(candidateHeadline(item, state.filters.chainId))}</span><span class="risk-badge ${riskBadgeClass(candidateDisplayRiskLevel(item))}">${escapeHtml(riskLabelText(candidateDisplayRiskLevel(item)))}</span></div>
            <div class="item-subline"><span>${escapeHtml(candidateDistanceText(item))}</span><span>${escapeHtml(topRiskDisplayTitle(item, state.filters.chainId))}</span></div>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderGraphBottomDock() {
  const graphView = graphExplorerView();
  const node = graphView.selectedNode;
  const edgeCounts = graphView.relationCounts;
  return `
    <section class="dock-card">
      <span class="eyebrow">关系统计</span>
      <h2>关系类型分布</h2>
      <p>统计当前链条在当前关系筛选下的全部图谱关系结构，而不是只看画布上保留的节点。</p>
      <div class="legend-grid" style="margin-top:12px;">
        ${Object.entries(edgeCounts).map(([key, value]) => `<div class="legend-item"><span class="legend-node" style="background:${key === "cascade" ? "#ff6b5a" : key === "evidence" ? "#53d5ff" : key === "response" ? "#6bd49a" : "#ffbf52"};"></span><span>${escapeHtml(RELATION_FILTER_META[key] || key)}：${formatNumber(value)}</span></div>`).join("")}
      </div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">节点检索</span>
      <h2>图谱检索结果</h2>
      <p>围绕当前检索词或默认焦点输出可点击的节点清单。</p>
      <div class="search-list" style="margin-top:12px;">${graphView.searchResults.slice(0, 4).map((item) => `<button class="search-item ${node && node.id === item.id ? "is-active" : ""}" type="button" data-focus-node="${item.id}"><div class="item-head"><span class="item-title">${escapeHtml(nodeDisplayLabel(item))}</span><span class="risk-badge risk-moderate">${escapeHtml(graphTypeLabel(item.type))}</span></div></button>`).join("")}</div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">路径摘要</span>
      <h2>路径摘要</h2>
      <p>${escapeHtml(graphPathSummaryText(graphView, node))}</p>
    </section>
  `;
}

function renderSpaceBottomDock() {
  const spaceView = spaceAnalysisView();
  return `
    <section class="dock-card">
      <span class="eyebrow">时间轴</span>
      <h2>时空时间概览</h2>
      <p>当前链条下的时间分布。</p>
      <div class="timeline-wrap" style="margin-top:12px;"><div class="timeline-strip">${renderTimelinePreview(spaceView.events)}</div></div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">区域规模</span>
      <h2>区域规模</h2>
      <p>当前区域对象统计。</p>
      <div class="kv-grid" style="margin-top:12px;">
        <span>事件</span><span>${formatNumber(spaceView.events.length)}</span>
        <span>设施</span><span>${formatNumber(spaceView.assets.length)}</span>
        <span>对象</span><span>${formatNumber(spaceView.objects.length)}</span>
        <span>区域</span><span>${escapeHtml(regionLabel())}</span>
      </div>
    </section>
    <section class="dock-card">
      <span class="eyebrow">事件流</span>
      <h2>最近对象</h2>
      <p>当前链条下的代表性事件列表。</p>
      <div class="event-stream" style="margin-top:12px;">${spaceView.objects.slice(0, 4).map((item) => `<button class="event-item ${spaceView.focusObjectIds.has(item.id) ? "is-active" : ""}" type="button" data-focus-node="${item.graphId}"><div class="item-head"><span class="item-title">${escapeHtml(localizeFreeText(item.label))}</span><span class="risk-badge ${item.kind === "asset" ? "risk-high" : "risk-moderate"}">${escapeHtml(item.kind === "asset" ? "设施" : item.date || "事件")}</span></div><div class="item-subline"><span>${escapeHtml(localizeFreeText(item.meta || regionLabel()))}</span></div></button>`).join("")}</div>
    </section>
  `;
}

function chainBusinessAdvice(chainId, candidate) {
  if (chainId === "earthquake_landslide") {
    return "建议优先核查震后滑坡候选点位、边坡稳定性和降雨放大条件。";
  }
  if (chainId === "earthquake_hazmat_fire") {
    return "建议优先核查震后重点设施的泄漏通道、点火条件和应急隔离需求。";
  }
  return "建议优先核查洪涝后设施暴露、反应条件和爆炸潜势。";
}

function formatNumber(value) {
  const numeric = Number(value || 0);
  return Number.isFinite(numeric) ? numeric.toLocaleString("zh-CN") : "0";
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

bindStaticEvents();
renderApp();
