/* Restaurant lookup with Google Places (New), shared by home.html and pack.html.
   Only real fields from Place Details are used: name, address, phone, website, rating, rating count,
   opening hours, up to 3 photos and the place id. Nothing about the restaurant is invented; a missing
   field stays empty and the page leaves that row out. Without a key (assets/places-config.js) the
   pages fall back to a demo with Maira Mediterranean Grill. */
(function(){
var C=window.ANTLER_CONFIG||{},KEY=(C.googleMapsKey||'').trim(),failed=false,libP=null,token=null;
var DEMO={demo:true,id:'',name:'Maira Mediterranean Grill',address:'',phone:'',website:'',rating:null,ratingCount:null,hours:[],
  photos:[{src:'assets/food/kabob-plate.jpg',attr:[]},{src:'assets/food/shawarma.jpg',attr:[]},{src:'assets/food/falafel.jpg',attr:[]}]};
var FIELDS=['id','displayName','formattedAddress','nationalPhoneNumber','websiteURI','rating','userRatingCount','regularOpeningHours','photos'];
var TYPES=['restaurant','cafe','bakery','bar','meal_takeaway'];

function lib(){
  if(!KEY||failed)return Promise.reject(new Error('Google lookup is off'));
  if(!libP)libP=new Promise(function(res,rej){
    window.gm_authFailure=function(){failed=true;rej(new Error('Google rejected the key'))};
    window.__antlerMaps=function(){google.maps.importLibrary('places').then(res,rej)};
    var s=document.createElement('script');
    s.src='https://maps.googleapis.com/maps/api/js?key='+encodeURIComponent(KEY)+'&v=weekly&loading=async&libraries=places&region=US&language=en&callback=__antlerMaps';
    s.async=true;s.onerror=function(){failed=true;rej(new Error('Google Maps did not load'))};
    document.head.appendChild(s);
  });
  return libP;
}
function suggest(q){
  return lib().then(function(P){
    if(!token)token=new P.AutocompleteSessionToken();
    return P.AutocompleteSuggestion.fetchAutocompleteSuggestions({input:q,sessionToken:token,includedPrimaryTypes:TYPES,region:'us',language:'en'});
  }).then(function(r){
    return (r.suggestions||[]).filter(function(s){return s.placePrediction}).slice(0,5).map(function(s){
      var p=s.placePrediction;
      return {main:p.mainText?p.mainText.text:String(p.text||''),secondary:p.secondaryText?p.secondaryText.text:'',prediction:p};
    });
  });
}
function normalise(pl){
  var oh=pl.regularOpeningHours,ph=(pl.photos||[]).slice(0,3);
  return {demo:false,id:pl.id||'',name:pl.displayName||'',address:pl.formattedAddress||'',phone:pl.nationalPhoneNumber||'',
    website:pl.websiteURI||'',rating:typeof pl.rating==='number'?pl.rating:null,
    ratingCount:typeof pl.userRatingCount==='number'?pl.userRatingCount:null,
    hours:oh&&oh.weekdayDescriptions?oh.weekdayDescriptions.slice():[],
    photos:ph.map(function(p){return {src:p.getURI({maxWidth:900}),attr:(p.authorAttributions||[]).map(function(a){return {name:a.displayName||'',uri:a.uri||''}})}})};
}
/* target: a prediction from suggest(), or a place id string */
function details(target){
  return lib().then(function(P){
    var pl=typeof target==='string'?new P.Place({id:target}):target.toPlace();
    return pl.fetchFields({fields:FIELDS}).then(function(){token=null;return normalise(pl)});
  });
}
function save(p){try{sessionStorage.setItem('antler.place',JSON.stringify(p))}catch(e){}}
function load(id){try{var p=JSON.parse(sessionStorage.getItem('antler.place')||'null');return p&&(!id||p.id===id)?p:null}catch(e){return null}}
/* weekdayDescriptions runs Monday to Sunday; returns today's hours without the day name, or '' */
function today(hours){
  if(!hours||hours.length!==7)return '';
  var t=hours[(new Date().getDay()+6)%7]||'',i=t.indexOf(':');
  return i>-1?t.slice(i+1).trim():t;
}
function ratingText(p){
  if(p.rating==null)return '';
  var t=p.rating.toFixed(1);
  if(p.ratingCount!=null)t+=' · '+p.ratingCount.toLocaleString('en-US')+' Google review'+(p.ratingCount===1?'':'s');
  return t;
}
window.AntlerPlaces={enabled:function(){return !!KEY&&!failed},demo:DEMO,suggest:suggest,details:details,save:save,load:load,today:today,ratingText:ratingText};
})();
