const fs=require('fs'),vm=require('vm');
const context={console};vm.createContext(context);
vm.runInContext(fs.readFileSync(__dirname+'/bank.js','utf8'),context);
const report=vm.runInContext(`({
  rules:RULES.length,total:QUESTION_BANK.length,
  paper1:QUESTION_BANK.filter(q=>q.paper==='paper1').length,
  paper2:QUESTION_BANK.filter(q=>q.paper==='paper2').length,
  single:QUESTION_BANK.filter(q=>q.type==='single').length,
  multiple:QUESTION_BANK.filter(q=>q.type==='multiple').length,
  indefinite:QUESTION_BANK.filter(q=>q.type==='indefinite').length,
  new2026:QUESTION_BANK.filter(q=>q.isNew2026).length,
  subjects:new Set(QUESTION_BANK.map(q=>q.subject)).size,
  uniqueIds:new Set(QUESTION_BANK.map(q=>q.id)).size,
  invalidAnswers:QUESTION_BANK.filter(q=>!q.answer.length||q.answer.some(a=>!'ABCD'.includes(a))).length
})`,context);
console.log(JSON.stringify(report,null,2));
