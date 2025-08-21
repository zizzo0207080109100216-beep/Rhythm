activeNotes.forEach(note=>{
  if(parseInt(note.dataset.col)===col){
    const noteCenterY = parseFloat(note.style.top) + 20; // ノート中央
    if(noteCenterY >= judgeY && !hit){ // 黄色バーより下で判定
      score += 100;
      combo++;
      hit = true;
      showJudgeText("Good");
      playClickSound();
      note.remove();
      return;
    }
  }
  newActiveNotes.push(note);
});

