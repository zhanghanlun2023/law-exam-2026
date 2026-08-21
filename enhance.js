// 针对非全真专项训练，动态调整候考说明与答题卡标题。
const baseOpenLobby=openLobby;
openLobby=function(cfg){
  baseOpenLobby(cfg);
  const items=$$('.rules li');
  if(cfg.full){
    items[0].textContent='本卷共100题，考试时间180分钟，满分150分。';
    items[1].textContent='第1—50题为单项选择题，每题1分；第51—100题为多项选择题与不定项选择题，每题2分。';
  }else{
    const count=cfg.count||cfg.custom?.length||0;
    items[0].textContent=`本次专项训练共${count}题，系统按正式考试节奏配置答题时间。`;
    items[1].textContent='题目包含单项选择、多项选择和不定项选择；多选、少选、错选均不得分。';
  }
};
const baseRenderCard=renderCard;
renderCard=function(){
  baseRenderCard();
  const sections=$$('.card-section');
  if(state.mode==='practice'){
    sections[0].querySelector('h4').innerHTML=`题目导航 <span>1—${state.paper.length}</span>`;
    sections[1].classList.add('hidden');
  }else{
    sections[0].querySelector('h4').innerHTML='单项选择题 <span>1—50</span>';
    sections[1].querySelector('h4').innerHTML='多选/不定项 <span>51—100</span>';
    sections[1].classList.remove('hidden');
  }
};
