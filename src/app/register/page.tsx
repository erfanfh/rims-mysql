'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {postJson} from '@/lib/browser';
export default function Register(){const router=useRouter();const [state,setState]=useState({code:'',name:'',job:'',specialization:'',experience:'',education:'',familiarity:'',consent:false});const [err,setErr]=useState('');const [busy,setBusy]=useState(false);const [invitedOrg,setInvitedOrg]=useState('');
 const set=(key:string,v:unknown)=>{setState(s=>({...s,[key]:v}));if(key==='code')setInvitedOrg('')};
 async function submit(e:React.FormEvent){e.preventDefault();setErr('');setBusy(true);try{
 await postJson('/api/register',{code:state.code,name:state.name,job:state.job,specialization:state.specialization,experience:Number(state.experience),education:state.education,familiarity:state.familiarity,consent:state.consent});router.replace('/assessment');
 }catch(e){setErr(e instanceof Error?e.message:'ثبت اطلاعات ناموفق بود.')}finally{setBusy(false)}}
 return <div className="container section max-w-3xl"><div className="card"><span className="badge mb-4">ثبت مشخصات پژوهشی</span><h1 className="h2 mb-2">اطلاعات پاسخ‌دهنده</h1><p className="muted text-sm mb-6">نام سازمان از کد دعوتی که پژوهشگر برای شرکت شما صادر کرده است شناسایی می‌شود. افراد مختلف یک شرکت کدهای مجزا دریافت می‌کنند.</p><div className="flex gap-2 items-end mb-4"><div className="flex-1"><label className="label">کد دعوت سازمان</label>
 <input
  className="input"
  name="code"
  form="register-form"
  required
  minLength={16}
  maxLength={200}
  value={state.code}
  onChange={e => set('code', e.target.value)}
/></div><button type="button" className="btn" onClick={async()=>{try{const r=await postJson('/api/invite-preview',{code:state.code});setInvitedOrg(r.organization.name);setErr('');}catch(e){setErr(String(e))}}}>بررسی کد</button></div>{invitedOrg&&<div className="alert alert-ok mb-5">نام سازمان: {invitedOrg}</div>}<form
  id="register-form"
  onSubmit={submit}
  className="grid sm:grid-cols-2 gap-x-5 gap-y-4"
>
 {([['name','نام و نام خانوادگی','text'],['job','سمت شغلی','text'],['specialization','حوزه تخصصی','text'],['experience','سابقه کار (سال)','number']] as const).map(([key,title,type])=><label key={key}><span className="label">{title}</span><input required className="input" type={type} min={type==='number'?0:undefined} max={type==='number'?80:undefined} step={type==='number'?'0.5':undefined} value={state[key]} onChange={e=>set(key,e.target.value)}/></label>)}
 <label>
  <span className="label">میزان تحصیلات</span>
  <select
    className="select"
    required
    value={state.education}
    onChange={e => set('education', e.target.value)}
  >
    <option value="" disabled>
      انتخاب کنید
    </option>
    {['کارشناسی', 'کارشناسی ارشد', 'دکتری'].map(x => (
      <option key={x} value={x}>
        {x}
      </option>
    ))}
  </select>
</label>
 <label>
  <span className="label">
    میزان آشنایی با مدیریت ریسک سازمانی
  </span>

  <select
    className="select"
    required
    value={state.familiarity}
    onChange={e => set('familiarity', e.target.value)}
  >
    <option value="" disabled>
      انتخاب کنید
    </option>

    {['کم', 'متوسط', 'زیاد'].map(x => (
      <option key={x} value={x}>
        {x}
      </option>
    ))}
  </select>
</label>
 <div className="sm:col-span-2 alert"><strong>رضایت آگاهانه</strong><p>این پرسش‌نامه برای پژوهش دانشگاهی جمع‌آوری می‌شود.</p></div>
 <label className="sm:col-span-2 flex items-center gap-3"><input type="checkbox" checked={state.consent} onChange={e=>set('consent',e.target.checked)} required/><span className="text-sm">مطالب فوق را خوانده‌ام و با شرکت در پژوهش موافقم.</span></label>
 {err&&<p className="alert alert-error sm:col-span-2" role="alert">{err}</p>}<button className="btn btn-primary sm:col-span-2" disabled={busy||!state.consent}>{busy?'در حال ثبت...':'تأیید اطلاعات و ورود به پرسش‌نامه'}</button></form></div></div>}
