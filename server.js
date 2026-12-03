const express = require('express');
const cors = require('cors');
const multer = require('multer');
const OpenAI = require('openai');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const app = express();
const upload = multer({storage:multer.memoryStorage(),limits:{fileSize:20*1024*1024,files:5}});
app.use(cors({origin:process.env.FRONTEND_ORIGIN ? process.env.FRONTEND_ORIGIN.split(',') : true}));
app.use(express.json({limit:'1mb'}));
app.get('/health',(_req,res)=>res.json({ok:true,service:'BerufLernPro AI'}));

app.post('/api/ai/exercises',upload.array('documents',5),async(req,res)=>{
  try{
    if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'OPENAI_API_KEY ist auf dem Server nicht eingerichtet.'});
    if(!req.files?.length)return res.status(400).json({error:'Bitte mindestens eine Unterlage hochladen.'});
    const chunks=[];
    for(const file of req.files){
      const ext=(file.originalname.split('.').pop()||'').toLowerCase();
      let text='';
      if(ext==='pdf'){const parsed=await pdfParse(file.buffer);text=parsed.text;}
      else if(ext==='docx'){const parsed=await mammoth.extractRawText({buffer:file.buffer});text=parsed.value;}
      else if(ext==='txt'||ext==='md')text=file.buffer.toString('utf8');
      else return res.status(415).json({error:'Unterstützt werden PDF, DOCX, TXT und MD.'});
      if(text.trim())chunks.push('DATEI: '+file.originalname+'\n'+text.slice(0,45000));
    }
    const source=chunks.join('\n\n---\n\n').slice(0,100000);
    if(!source.trim())return res.status(422).json({error:'In den Dateien wurde kein lesbarer Text gefunden. Bei eingescannten PDFs bitte OCR verwenden.'});
    const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
    const prompt=`Du bist ein freundlicher, fachlich sorgfältiger Lerncoach für die berufliche Ausbildung in Deutschland.
Erstelle ausschließlich auf Basis des folgenden Materials passende Lernaufgaben.
Beruf: ${String(req.body.profession||'Allgemein').slice(0,120)}
Gewünschte Art: ${String(req.body.exerciseType||'mixed').slice(0,40)}
Schwierigkeit: ${String(req.body.difficulty||'Mittel').slice(0,40)}
Erstelle 6 abwechslungsreiche Aufgaben. Bei Rechenaufgaben einen nachvollziehbaren Lösungsweg angeben.
Erfinde keine Normen oder Sicherheitsregeln. Weise bei sicherheitsrelevanten Themen darauf hin, dass betriebliche Vorgaben und Lehrkraft maßgeblich sind.
Antworte als JSON mit dem Format {"exercises":[{"title":"...","question":"...","solution":"..."}]}.
LERNUNTERLAGEN:
${source}`;
    const completion=await client.chat.completions.create({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',response_format:{type:'json_object'},messages:[{role:'system',content:'Erstelle hilfreiche und altersgerechte Berufsausbildungsübungen. Verwende nur Informationen aus dem Material und kennzeichne fehlende Angaben.'},{role:'user',content:prompt}],temperature:0.4});
    const result=JSON.parse(completion.choices[0].message.content||'{}');
    if(!Array.isArray(result.exercises))throw new Error('Die KI-Antwort hatte nicht das erwartete Format.');
    res.json({exercises:result.exercises.slice(0,10)});
  }catch(error){console.error('AI exercise error:',error);res.status(500).json({error:'Übungen konnten nicht erstellt werden. '+(process.env.NODE_ENV==='development'?error.message:'Bitte später erneut versuchen.')});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log('BerufLernPro AI läuft auf Port '+port));
