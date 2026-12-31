// Order and operationalStatus are derived from CAREER_SOURCE_MASTER.json personal_projects.
const products = [
  {"id":"train-gallery","name":"트레인갤러리","description":"운동 영상을 달력에 기록하고, 자막과 스티커를 넣어 브이로그를 만들 수 있어요.","url":"https://play.google.com/store/apps/details?id=com.trainingapp.traingallery","format":"phones","images":[["final/train-gallery-calendar-20261106.png","Train Gallery 실제 운동 달력 화면"],["final/train-gallery-vlog-20261106.png","Train Gallery 실제 브이로그 타임라인·자막·스티커 편집 화면"]],"operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"used-pick-web","name":"USED PICK","description":"여러 중고 거래 사이트의 PC 부품 시세와 견적을 한곳에서 비교해요.","url":"https://used-pick.com/","images":[["final/used-pick-web-20261113.png","USED PICK의 Intel Core i5-12400F 현재 매물·표시 가격 비교 화면"]],"operationalStatus":"서비스 중","kind":"웹 서비스"},
  {"id":"used-pick-app","name":"USED PICK 앱","description":"중고 PC 부품 매물과 가격을 휴대폰에서 비교해요.","url":"https://play.google.com/store/apps/details?id=com.usedpick.app","format":"phones","images":[["final/used-pick-android-picky-20261113.png","USED PICK Android의 픽이 캐릭터와 실제 검색 화면을 사용한 스토어 소개 이미지"],["final/used-pick-android-search-20261112.png","USED PICK 실제 Android TWA 검색 화면을 사용한 기능 소개 이미지"]],"note":"Google Play에서 정식 출시된 Android 앱입니다.","operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"woori-journey","name":"우리여정","description":"가족과 연인의 사진, 이야기, 방문 장소를 달력과 지도에 기록해요.","url":"https://play.google.com/store/apps/details?id=app.dulharu.couple","format":"promo","images":[["final/woori-journey-feature-20261112.png","우리여정 사진 일기와 추억 지도 소개. 합성 샘플 기록을 사용한 홍보 이미지."]],"note":"Google Play에서 정식 출시된 Android 앱입니다.","operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"mori-cam","name":"MORI CAM","description":"컬러·필름 효과로 사진을 찍고 네컷 사진을 만들어요.","url":"https://play.google.com/store/apps/details?id=com.moricam.app","linkLabel":"Google Play","format":"phones","images":[["final/mori-cam-camera-20261114.png","MORI CAM 실제 카메라 UI. 레몬과 파란 화병 샘플 미리보기."],["final/mori-cam-four-shot-20261114.png","MORI CAM 실제 네컷 사진 저장·공유 UI. 인물 사진이 아닌 샘플 이미지."]],"note":"대한민국 Google Play에서 정식 출시된 Android 앱입니다.","operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"mirror-focus","name":"미러루","description":"눈과 눈썹 등 얼굴 부위를 확대하고 양쪽을 비교할 수 있는 거울 앱이에요.","url":"https://play.google.com/store/apps/details?id=kr.suyong.mirrorfocus","linkLabel":"Google Play","format":"phones","images":[["final/mirror_brows_stack_20261204.png","미러루 눈썹 위아래 비교 화면을 보여주는 익명 도식"]],"operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"salary-clock","name":"월급도둑","description":"출퇴근 시간을 기록하고 오늘 번 급여를 실시간으로 확인해요.","url":"https://play.google.com/store/apps/details?id=com.allrightsoft.clockinout","linkLabel":"Google Play","format":"phones","images":[["final/salary-clock-20261219.png","월급도둑의 근무 시간과 급여 예시 화면"]],"operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"doll-toss","name":"클로 갤러리","description":"3D 집게로 인형을 뽑고, 모은 인형을 진열장에 원하는 대로 배치해요.","url":"https://tndud2505-ops.itch.io/claw-gallery","linkLabel":"itch.io에서 플레이","images":[["final/claw-gallery-20261220.jpg","클로 갤러리에서 집게로 봉제인형을 조준하는 화면"]],"operationalStatus":"서비스 중","kind":"웹 게임"},
  {"id":"yeobaek-memo","name":"여백 메모","description":"글·사진·손글씨와 스티커를 한 장에 모으고 기기에 저장하는 디지털 공책이에요.","url":"https://play.google.com/store/apps/details?id=app.memo.v2","linkLabel":"Google Play","format":"phones","images":[["final/yeobaek-memo-20261222.png","여백 메모 줄공책에 작은 메모지를 배치하고 형광펜과 손글씨로 강조한 예시 화면"],["final/yeobaek-memo-stickers-20261222.png","여백 메모의 할 일·일상·일정 스티커 선택 화면"]],"note":"대한민국 Google Play에서 정식 출시된 Android 앱입니다.","operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"punch-fx","name":"펀치 이펙트","description":"혼자 하는 복싱 영상에서 펀치를 찾아 타격 효과와 효과음을 입혀요.","url":"https://play.google.com/store/apps/details?id=com.allrightsoft.punchfx","linkLabel":"Google Play","format":"phones","images":[["final/punch-fx-hit-20261231.jpg","펀치 이펙트에서 펀치에 폭발 효과를 입힌 화면. 인물은 AI로 만든 가상 인물"],["final/punch-fx-styles-20261231.jpg","펀치 이펙트에서 만화 스타일로 바꾼 화면. 인물은 AI로 만든 가상 인물"]],"note":"대한민국 Google Play에서 정식 출시된 Android 앱입니다.","operationalStatus":"서비스 중","kind":"Android 앱"},
  {"id":"fitroom","name":"FitRoom","description":"헬스장·PT 센터의 강사와 회원이 PT 횟수, 출석, 채팅, 식단, 인바디 기록을 함께 써요.","url":"https://play.google.com/store/apps/details?id=com.allrightsoft.fitroom","linkLabel":"Google Play","format":"phones","secondary":{"url":"https://fitroom-pt.web.app/","label":"웹 바로가기"},"images":[["final/fitroom-inbody-20261231.jpg","FitRoom의 부위별 근육·체지방과 인바디 표준 범위 예시 화면"],["final/fitroom-coach-20261231.jpg","FitRoom 강사의 회원 목록 예시 화면"]],"note":"대한민국 Google Play에서 정식 출시된 Android 앱입니다.","operationalStatus":"서비스 중","kind":"웹 · Android 앱"},
  {"id":"k-stock","name":"K Stock","description":"국내 주식을 종목·테마로 찾고, 차트와 보조지표로 비교해 보세요.","url":null,"images":[["final/k-stock-chart-20261113.png","K Stock 실제 LG전자 상세 차트와 이동평균선·거래량·공시일 화면"]],"operationalStatus":"폐기","kind":"웹 서비스","linkLabel":"서비스 중지"},
  {"id":"jira","name":"Jira Obsidian","description":"Epic·Task·Subtask를 트리와 맵으로 펼쳐 보고, 업무 사이의 연결 관계를 살펴보세요. 선택한 이슈의 설명과 댓글을 확인하고 Jira 원문으로 바로 이동할 수 있습니다.","url":null,"format":"dark","images":[["jira-context-map-20260909.png","Jira 예시 프로젝트의 이슈 트리와 관계 맵"]],"operationalStatus":"폐기","kind":"Jira 앱","linkLabel":"서비스 중지"},
  {"id":"coteepet","name":"COTEEPET","description":"작업 화면의 Codex Pet 캐릭터를 검색하고, 동작을 미리 확인해 패키지를 내려받던 웹 카탈로그입니다.","url":null,"images":[["coteepet-20261011.png","COTEEPET의 캐릭터 검색과 동작 미리보기 카탈로그"]],"operationalStatus":"폐기","kind":"웹 카탈로그","linkLabel":"서비스 중지"},
  {"id":"emotown","name":"EMOTOWN","description":"디자인과 콘텐츠에 쓰는 이모티콘 세트를 둘러보고, 이미지 묶음을 내려받던 웹 갤러리입니다.","url":null,"images":[["emotown-20261011.png","EMOTOWN의 이모티콘 세트 검색과 갤러리"]],"operationalStatus":"폐기","kind":"웹 갤러리","linkLabel":"서비스 중지"},
  {"id":"virtual-mcu","name":"Virtual MCU","description":"브라우저에서 C 펌웨어와 MCU·모터 회로의 제어 흐름을 연결하는 웹 실습 도구입니다. 핀과 레지스터, H-Bridge의 신호 경로를 따라가는 임베디드 제어 환경입니다.","url":"https://virtual-mcu-training-env.pages.dev/","images":[["final/virtual-mcu-20261113.png","Virtual MCU의 모터 회로와 MCU 핀·레지스터 탐색 화면"]],"operationalStatus":"검토 중","kind":"웹 실습 도구","linkLabel":"검토용 화면"},
  {"id":"chat-analysis","name":"대화 분석","description":"카카오톡에서 내보낸 TXT의 통계와 표현, 이야기의 연결을 살펴보는 앱입니다. 분석 결과와 원문 근거를 연결하는 흐름을 개발하고 있습니다.","url":"https://saigyeol-chat-analysis.tndud2503.workers.dev/","images":[["chat-analysis-sample-20260908.png","실제 개인 대화 대신 가상 대화로 구성한 통계·대화 연결 예시"]],"note":"개발 중 · 감정이나 관계를 확정하는 진단 도구는 아닙니다.","operationalStatus":"검토 중","kind":"앱","linkLabel":"검토용 화면"}
];
const siteLocale=window.SiteI18n;
const t=siteLocale.t;
const indexButtons=[...document.querySelectorAll('[data-product]')];
const stage=document.querySelector('.product-stage');
const media=document.querySelector('.product-media');
const mediaImages=document.querySelector('.media-images');
const heading=document.querySelector('.product-heading');
const primaryLink=document.querySelector('#product-link');
const secondaryLink=document.querySelector('#product-secondary-link');
const note=document.querySelector('#product-note');
const dialog=document.querySelector('.image-dialog');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
const productIndex=document.querySelector('.product-index');
const statusBar=document.querySelector('.catalog-statuses');
const statusButtons=[...statusBar.querySelectorAll('button')];
const requestedProduct=new URL(location.href).searchParams.get('app');
let activeId=products.some(product=>product.id===requestedProduct)?requestedProduct:'train-gallery';
let transitionId=0;

function productImages(product){
  return product.images.map(([file,alt])=>{
    const img=new Image();
    img.src='assets/'+file;
    const translatedAlt=t(alt);
    img.alt=siteLocale.locale==='ko-KR'||translatedAlt!==alt?translatedAlt:t('제품 소개 이미지')+' · '+t(product.name);
    img.decoding='async';
    return img;
  });
}
function updateProduct(product,images){
  product=siteLocale.product(product);
  activeId=product.id;
  stage.dataset.activeProduct=product.id;
  document.querySelector('#product-title').textContent=product.name;
  document.querySelector('#product-description').textContent=product.description;
  const status=t(product.operationalStatus==="폐기"?"서비스 중지":product.operationalStatus==="검토 중"?"서비스 예정":product.operationalStatus);
  const linkLabel=product.url?(product.linkLabel||t('열어보기')):status;
  primaryLink.querySelector('span').textContent=linkLabel;
  if(product.url)primaryLink.href=product.url;
  else primaryLink.removeAttribute('href');
  primaryLink.setAttribute('aria-disabled',String(!product.url));
  primaryLink.setAttribute('aria-label',product.name+' · '+linkLabel+', '+t(product.url?'새 창':'서비스 링크 없음'));
  secondaryLink.hidden=!product.secondary;
  if(product.secondary){secondaryLink.href=product.secondary.url;secondaryLink.textContent=product.secondary.label;}
  else secondaryLink.removeAttribute('href');
  note.hidden=false;
  note.textContent=[status,product.kind,product.note].filter(Boolean).join(' · ');
  media.dataset.format=product.format||'screen';
  media.setAttribute('aria-label',product.name+' · '+t('제품 화면 크게 보기'));
  mediaImages.replaceChildren(...images);
  indexButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.product===product.id)));
  document.querySelector('#product-announcement').textContent=product.name+' · '+t('선택됨');
  const url=new URL(location.href);url.searchParams.set('app',product.id);history.replaceState(null,'',url);
}
async function activateProduct(id){
  const currentTransition=++transitionId;
  if(id===activeId){
    [heading,mediaImages].forEach(element=>element.getAnimations().forEach(animation=>animation.cancel()));
    return;
  }
  const product=products.find(item=>item.id===id);
  if(!product)return;
  const images=productImages(product);
  await Promise.allSettled(images.map(img=>img.decode()));
  if(currentTransition!==transitionId)return;
  [heading,mediaImages].forEach(element=>element.getAnimations().forEach(animation=>animation.cancel()));
  if(reducedMotion.matches){updateProduct(product,images);return;}
  const out=mediaImages.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-9px)'}],{duration:120,easing:'ease-in',fill:'forwards'});
  await out.finished.catch(()=>{});
  if(currentTransition!==transitionId){out.cancel();return;}
  updateProduct(product,images);
  out.cancel();
  heading.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'cubic-bezier(.2,.7,.2,1)'});
  mediaImages.animate([{opacity:0,transform:'translateY(15px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});
}
function showProductGroup(selected) {
  for (const button of statusButtons) {
    const isSelected = button === selected;
    button.setAttribute('aria-pressed', String(isSelected));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !isSelected;
  }
}

const initialButton=indexButtons.find(item=>item.dataset.product===activeId);
const initialGroup=initialButton.closest('.index-group');
showProductGroup(statusButtons.find(button=>button.getAttribute('aria-controls')===initialGroup.id));
statusBar.hidden = false;
function revealSelection(){
  const selected=productIndex.querySelector('[aria-pressed="true"]');
  const strip=productIndex.getBoundingClientRect();
  const item=selected.getBoundingClientRect();
  productIndex.scrollLeft+=Math.max(0,item.right-strip.right)+Math.min(0,item.left-strip.left);
}
document.fonts.ready.then(revealSelection);
for (const button of statusButtons) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    showProductGroup(button);
    productIndex.scrollLeft = 0;
    const group = document.getElementById(button.getAttribute('aria-controls'));
    activateProduct(group.querySelector('[data-product]').dataset.product);
  });
}

indexButtons.forEach(button=>{
  button.addEventListener('click',()=>{
    activateProduct(button.dataset.product);
  });
  button.addEventListener('keydown',event=>{
    const directions={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1};
    const visibleButtons=indexButtons.filter(item=>!item.closest('[hidden]'));
    const visibleIndex=visibleButtons.indexOf(button);
    let target;
    if(event.key==='Home')target=0;
    else if(event.key==='End')target=visibleButtons.length-1;
    else if(event.key in directions)target=(visibleIndex+directions[event.key]+visibleButtons.length)%visibleButtons.length;
    else return;
    event.preventDefault();
    visibleButtons[target].focus();
    activateProduct(visibleButtons[target].dataset.product);
  });
});
media.addEventListener('pointermove',event=>{
  if(reducedMotion.matches||!finePointer.matches)return;
  const rect=media.getBoundingClientRect();
  mediaImages.style.setProperty('--tilt-x',((.5-(event.clientY-rect.top)/rect.height)*2.8).toFixed(2)+'deg');
  mediaImages.style.setProperty('--tilt-y',(((event.clientX-rect.left)/rect.width-.5)*3.6).toFixed(2)+'deg');
});
media.addEventListener('pointerleave',()=>{
  mediaImages.style.setProperty('--tilt-x','0deg');
  mediaImages.style.setProperty('--tilt-y','0deg');
});
media.addEventListener('click',()=>{
  const product=products.find(item=>item.id===activeId);
  if(typeof dialog.showModal!=='function'){window.open('assets/'+product.images[0][0],'_blank','noopener,noreferrer');return;}
  document.querySelector('#dialog-title').textContent=t(product.name);
  const container=document.querySelector('.dialog-images');
  container.dataset.count=String(product.images.length);
  container.replaceChildren(...productImages(product));
  dialog.showModal();
  dialog.querySelector('.dialog-close').focus();
});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>media.focus());
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
});
const firstProduct=products.find(product=>product.id===activeId);
updateProduct(firstProduct,productImages(firstProduct));
if(!reducedMotion.matches){
  stage.animate([{opacity:.35,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.2,.7,.2,1)'});
  const contact=document.querySelector('.contact');
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){
      contact.animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:500,easing:'ease-out'});
      observer.disconnect();
    }
  },{threshold:.3});
  observer.observe(contact);
}
