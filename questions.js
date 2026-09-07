/* Validation et publication de la banque locale générée depuis le Wiki Dragon Ball. */
(function(){
  "use strict";
  const source=Array.isArray(window.DRAGON_WIKI_QUESTIONS)?window.DRAGON_WIKI_QUESTIONS:[];
  const bank=source.map((question,index)=>({...question,id:index+1}));
  if(bank.length!==10000)throw new Error(`Banque incomplète : ${bank.length} questions.`);
  if(new Set(bank.map(question=>question.signature)).size!==10000)throw new Error("La banque contient des questions en double.");
  if(bank.some(question=>question.options.length!==4||!question.options.includes(question.answer)||new Set(question.options).size!==4))throw new Error("La banque contient des propositions invalides.");
  if(bank.some(question=>question.difficultyFloor==="difficile"&&(question.difficulty==="facile"||question.difficulty==="moyen")))throw new Error("Un contenu hors séries principales a été classé sous son niveau minimal difficile.");
  if(bank.some(question=>(question.difficulty==="facile"||question.difficulty==="moyen")&&question.seriesScope!=="core"))throw new Error("Une question facile ou moyenne se trouve hors de Dragon Ball, Dragon Ball Z ou Dragon Ball Super.");
  if(bank.some(question=>question.difficulty==="facile"&&(!(question.seriesTags||[]).some(series=>series==="Dragon Ball"||series==="Dragon Ball Z")||(question.seriesTags||[]).includes("Dragon Ball Super"))))throw new Error("Le niveau facile doit rester exclusivement dans Dragon Ball et Dragon Ball Z.");
  if(bank.some(question=>question.difficulty==="moyen"&&!(question.seriesTags||[]).some(series=>["Dragon Ball","Dragon Ball Z","Dragon Ball Super"].includes(series))))throw new Error("Le niveau moyen doit rester dans Dragon Ball, Dragon Ball Z et Dragon Ball Super.");
  const normalizedQuestion=text=>text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  if(bank.some(question=>question.difficulty==="facile"&&question.category!=="Histoire"&&(question.question.length>200||/(premiere apparition|chapitre|episode|origine du nom|entourage|quel est le statut|cree ou concu|saga precede|saga vient apres|combien d)/.test(normalizedQuestion(question.question)))))throw new Error("Une question encyclopédique a été classée en facile.");
  window.DRAGON_QUIZ_QUESTIONS=bank;
  window.DRAGON_QUIZ_META={
    count:bank.length,
    categories:[...new Set(bank.map(question=>question.category))],
    facts:bank.length,
    difficulties:Object.fromEntries(["facile","moyen","difficile","impossible"].map(level=>[level,bank.filter(question=>question.difficulty===level).length]))
  };
  document.documentElement.dataset.questionCount=String(bank.length);
  document.documentElement.dataset.difficultyCounts=JSON.stringify(window.DRAGON_QUIZ_META.difficulties);
})();
