import { getAlert, getDocument, getDocuments, getNotice, getNotices, getWork, getWorks } from "@/lib/content";
import { formatDate, tx } from "@/lib/format";
import { listSearchLog } from "@/lib/search-log";
import { canPublish } from "@/lib/session";
import type { DocRecord, Notice, StaffRole, Work } from "@/lib/types";
import { DocumentArticle, NoticeArticle, WorkArticle } from "./records";

const empty = { mr: "", en: "" };

function message(ok: string, error: string) {
  if (error === "title") return "मराठी शीर्षक आवश्यक आहे.";
  if (error === "summary") return "पूर्वावलोकन किंवा प्रसिद्धीसाठी मराठी सारांश आवश्यक आहे.";
  if (error === "approver") return "प्रसिद्धीसाठी मंजुरी नाव आवश्यक आहे.";
  if (error === "date") return "प्रसिद्धीसाठी वैध दिनांक आवश्यक आहे (YYYY-MM-DD).";
  if (error === "sample") return "नमुना नोंद प्रसिद्ध करता येत नाही.";
  if (error === "forbidden") return "या भूमिकेला प्रसिद्धी किंवा संग्रहण करता येत नाही.";
  if (error === "file") return "फाइल स्वीकारली नाही. फक्त pdf, txt किंवा प्रतिमा, २ एमबीपर्यंत, आणि सुरक्षित मार्ग.";
  if (error === "readonly") return "होस्ट केलेल्या संकेतस्थळावर प्रसिद्धी उपलब्ध नाही. येथील फाइल प्रणाली केवळ वाचता येते.";
  if (ok === "draft") return "मसुदा जतन झाला. तो सार्वजनिक पानावर दिसत नाही.";
  if (ok === "preview") return "पूर्वावलोकन स्थिती जतन झाली.";
  if (ok === "published") return "प्रसिद्ध झाले. सार्वजनिक पानावर दिसेल.";
  if (ok === "archived") return "संग्रहण झाले. ताज्या यादीतून निघेल आणि जुन्या संग्रहात राहील.";
  if (ok === "alert") return "तातडीच्या सूचनेची स्थिती बदलली.";
  return "";
}

export function LoginForm({ error }: { error: string }) {
  return (
    <div className="stack">
      <h1>कर्मचारी प्रवेश</h1>
      <p className="warning">
        हे स्टेजिंग कार्यप्रवाह आहे. ही उत्पादन-स्तर सुरक्षा नाही. स्रोत कोडमध्ये पासवर्ड ठेवू नका.
        पुनरावलोकन पासवर्ड (STAFF_PASSWORD) मसुदा आणि पूर्वावलोकन करतो; त्यातून प्रसिद्धी किंवा संग्रहण करता येत नाही.
        प्रसिद्धीसाठी वेगळा env var लागतो (STAFF_PUBLISH_PASSWORD). दोन्ही एकसारखे असल्यास प्रवेश पुनरावलोकनच राहतो.
      </p>
      {error === "invalid" ? <p className="error" role="alert">पासवर्ड चुकीचा आहे.</p> : null}
      {error === "config" ? <p className="error" role="alert">STAFF_PASSWORD सेट केलेला नाही. .env.example पहा.</p> : null}
      <form className="card form-grid" method="post" action="/api/staff/login">
        <label>
          पासवर्ड
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button type="submit">प्रवेश</button>
      </form>
    </div>
  );
}

export function Dashboard({ role, ok, error }: { role: StaffRole; ok: string; error: string }) {
  const note = message(ok, error);
  const alert = getAlert();
  const zeros = listSearchLog().filter((entry) => entry.zeroCount > 0);
  return (
    <div className="stack">
      <h1>कर्मचारी विभाग</h1>
      <p>भूमिका: {role === "admin" ? "प्रशासन" : role === "publisher" ? "प्रकाशक" : "पुनरावलोकन"}</p>
      {note ? <p className={error ? "error" : "success"} role="status">{note}</p> : null}
      <p className="warning">पुनरावलोकन पासवर्ड मसुदा आणि पूर्वावलोकन करतो. प्रसिद्धी आणि संग्रहण फक्त वेगळ्या STAFF_PUBLISH_PASSWORD ने होते.</p>
      <section className="card">
        <h2>तातडीची सूचना</h2>
        <p>{alert.active ? "सक्रिय" : "बंद"} — {tx(alert.headline, "mr")}</p>
        <form method="post" action="/api/staff/alert">
          <button type="submit" name="active" value={alert.active ? "0" : "1"} disabled={!canPublish(role)}>
            {alert.active ? "बंद करा" : "सक्रिय करा"}
          </button>
        </form>
        {!canPublish(role) ? <p className="meta">पुनरावलोकन भूमिका ही पट्टी बदलू शकत नाही.</p> : null}
      </section>
      <Section title="सूचना" href="/staff/edit/notices/new" action="नवीन सूचना" items={getNotices().map(noticeItem)} />
      <Section title="दस्तऐवज" href="/staff/edit/documents/new" action="नवीन दस्तऐवज" items={getDocuments().map(docItem)} />
      <Section title="विकास कामे" href="/staff/edit/works/new" action="नवीन काम" items={getWorks().map(workItem)} />
      <section className="card">
        <h2>शोध नोंद — निकाल नसलेले प्रश्न</h2>
        {zeros.length ? (
          <ul>
            {zeros.map((entry) => (
              <li key={entry.key}>{entry.q} — {entry.zeroCount}</li>
            ))}
          </ul>
        ) : <p>अद्याप अशी नोंद नाही.</p>}
      </section>
    </div>
  );
}

function Section({ title, href, action, items }: { title: string; href: string; action: string; items: { id: string; href: string; label: string; meta: string }[] }) {
  return (
    <section className="stack">
      <div className="section-head">
        <h2>{title}</h2>
        <a className="btn" href={href}>{action}</a>
      </div>
      <div className="card-grid">
        {items.map((item) => (
          <article className="card" key={item.id}>
            <h3>{item.label}</h3>
            <p className="meta">{item.meta}</p>
            <p><a className="btn" href={item.href}>संपादन</a></p>
          </article>
        ))}
      </div>
    </section>
  );
}

function noticeItem(notice: Notice) {
  return { id: notice.id, href: `/staff/edit/notices/${notice.id}`, label: tx(notice.title, "mr"), meta: `${statusText(notice.status)} · ${notice.publishedOn}` };
}
function docItem(document: DocRecord) {
  return { id: document.id, href: `/staff/edit/documents/${document.id}`, label: tx(document.title, "mr"), meta: `${statusText(document.status)} · ${document.category}` };
}
function workItem(work: Work) {
  return { id: work.id, href: `/staff/edit/works/${work.id}`, label: tx(work.title, "mr"), meta: `${statusText(work.status)} · ${work.workStatus}` };
}
function statusText(status: string) {
  if (status === "draft") return "मसुदा";
  if (status === "preview") return "पूर्वावलोकन";
  if (status === "published") return "प्रसिद्ध";
  return "संग्रह";
}

export function Editor({
  collection,
  id,
  role,
  ok,
  error,
}: {
  collection: string;
  id: string;
  role: StaffRole;
  ok: string;
  error: string;
}) {
  const note = message(ok, error);
  const notice = collection === "notices" && id !== "new" ? getNotice(id) : undefined;
  const work = collection === "works" && id !== "new" ? getWork(id) : undefined;
  const document = collection === "documents" && id !== "new" ? getDocument(id) : undefined;
  if (id !== "new" && !notice && !work && !document) {
    return (
      <div className="stack">
        {note ? <p className="error" role="alert">{note}</p> : null}
        <p className="error">ही नोंद सापडली नाही.</p>
      </div>
    );
  }
  const title = notice?.title || work?.title || document?.title || empty;
  const summary = notice?.summary || work?.summary || document?.summary || empty;
  const body = notice?.body || work?.body || document?.body || empty;
  const location = notice?.location || work?.location || document?.location || empty;
  const sample = notice?.sample ?? work?.sample ?? document?.sample ?? true;
  const publish = canPublish(role);
  return (
    <div className="stack">
      <p><a href="/staff">सूचीकडे परत</a></p>
      <h1>{id === "new" ? "नवीन नोंद" : "नोंद संपादन"}</h1>
      {note ? <p className={error ? "error" : "success"} role="status">{note}</p> : null}
      {ok === "published" && collection === "notices" && id !== "new" ? <p><a href={`/notices/${id}`}>सार्वजनिक पान पहा</a></p> : null}
      {id !== "new" ? <p><a href={`/staff/preview/${collection}/${id}`}>पूर्वावलोकन पहा</a></p> : null}
      <form className="card form-grid" method="post" action="/api/staff/content" encType="multipart/form-data">
        <input type="hidden" name="collection" value={collection} />
        <input type="hidden" name="id" value={id === "new" ? "" : id} />
        {notice ? <input type="hidden" name="channel" value={notice.channel ?? "official"} /> : null}
        <label>शीर्षक (मराठी)<input name="titleMr" required defaultValue={title.mr} /></label>
        <label>शीर्षक (English)<input name="titleEn" defaultValue={title.en} /></label>
        <label>सारांश (मराठी)<textarea name="summaryMr" rows={3} defaultValue={summary.mr} /></label>
        <label>सारांश (English)<textarea name="summaryEn" rows={3} defaultValue={summary.en} /></label>
        <label>मजकूर (मराठी)<textarea name="bodyMr" rows={5} defaultValue={body.mr} /></label>
        <label>मजकूर (English)<textarea name="bodyEn" rows={5} defaultValue={body.en} /></label>
        <label>दिनांक<span className="help">प्रसिद्धीसाठी वैध दिनांक YYYY-MM-DD आवश्यक आहे.</span>
          <input type="date" name="publishedOn" defaultValue={(notice?.publishedOn || work?.publishedOn || document?.publishedOn || "").slice(0, 10)} />
        </label>
        <label>स्थान (मराठी)<input name="locationMr" defaultValue={location.mr} /></label>
        <label>स्थान (English)<input name="locationEn" defaultValue={location.en} /></label>
        <label>मंजुरी नाव<span className="help">मसुद्यात रिकामे ठेवता येते. प्रसिद्धीसाठी मंजुरी नाव भरावे लागते.</span>
          <input name="approver" defaultValue={notice?.approver || work?.approver || document?.approver || ""} />
        </label>
        {collection === "notices" ? <NoticeFields notice={notice} /> : null}
        {collection === "works" ? <WorkFields work={work} /> : null}
        {collection === "documents" ? <DocumentFields document={document} /> : null}
        <label className="check"><input type="checkbox" name="sample" value="1" defaultChecked={id === "new" ? true : sample} /> नमुना (अधिकृत प्रसिद्धी नाही)</label>
        <p className="help">नमुना काढा फक्त तेव्हा, जेव्हा माहिती मंजूर असेल. नमुना खूण असलेली नोंद प्रसिद्ध होत नाही.</p>
        <p className="help">प्रसिद्धीसाठी मंजुरी नाव, वैध दिनांक, आणि नमुना खूण काढणे आवश्यक आहे.</p>
        <div className="actions">
          <button type="submit" name="action" value="draft">मसुदा जतन करा</button>
          <button type="submit" name="action" value="preview">पूर्वावलोकन</button>
          {publish ? <button type="submit" name="action" value="publish">प्रसिद्ध करा</button> : null}
          {publish && id !== "new" ? <button type="submit" name="action" value="archive">संग्रहण</button> : null}
        </div>
        {!publish ? <p className="meta">पुनरावलोकन भूमिका प्रसिद्धी आणि संग्रहण करू शकत नाही.</p> : null}
      </form>
    </div>
  );
}

function NoticeFields({ notice }: { notice?: Notice }) {
  return (
    <>
      <label>प्रकार
        <select name="kind" defaultValue={notice?.kind ?? "notice"}>
          <option value="notice">सूचना</option>
          <option value="gram-sabha">ग्रामसभा</option>
          <option value="resolution">ठराव</option>
        </select>
      </label>
      <label>बैठक दिनांक<input type="date" name="meetingDate" defaultValue={notice?.meetingDate ?? ""} /></label>
      <label>वेळ<input name="time" defaultValue={notice?.time ?? ""} /></label>
      <label>Time (English)<input name="timeEn" defaultValue={notice?.timeEn ?? ""} /></label>
      <label className="check"><input type="checkbox" name="timeIsSample" value="1" defaultChecked={notice?.timeIsSample ?? true} /> वेळ नमुना आहे</label>
      <label>स्थळ (मराठी)<input name="venueMr" defaultValue={notice?.venue.mr ?? ""} /></label>
      <label>Venue (English)<input name="venueEn" defaultValue={notice?.venue.en ?? ""} /></label>
      <label className="check"><input type="checkbox" name="venueIsSample" value="1" defaultChecked={notice?.venueIsSample ?? true} /> स्थळ नमुना आहे</label>
      <label>अंतिम दिनांक<input type="date" name="deadline" defaultValue={notice?.deadline ?? ""} /></label>
      <label>विषय, एक ओळीत एक (मराठी)<textarea name="agendaMr" rows={3} defaultValue={notice?.agenda.map((item) => item.mr).join("\n") ?? ""} /></label>
      <label>Agenda (English)<textarea name="agendaEn" rows={3} defaultValue={notice?.agenda.map((item) => item.en).join("\n") ?? ""} /></label>
      <label>फाइल मार्ग<input name="filePath" defaultValue={notice?.filePath ?? ""} /></label>
      <label>फाइल अपलोड<input type="file" name="upload" accept=".pdf,.txt,.png,.jpg,.jpeg,.webp" /></label>
    </>
  );
}

function WorkFields({ work }: { work?: Work }) {
  return (
    <>
      <label>कामाची स्थिती
        <select name="workStatus" defaultValue={work?.workStatus ?? "planned"}>
          <option value="planned">नियोजित</option>
          <option value="ongoing">सुरू</option>
          <option value="complete">पूर्ण</option>
        </select>
      </label>
      <label>प्रगती (मराठी)<textarea name="progressMr" rows={2} defaultValue={work?.progressNote.mr ?? ""} /></label>
      <label>Progress (English)<textarea name="progressEn" rows={2} defaultValue={work?.progressNote.en ?? ""} /></label>
      <label>मंजूर खर्च<span className="help">अधिकृत आकडा नसेल तर रिकामे ठेवा.</span>
        <input name="approvedCost" defaultValue={work?.approvedCost ?? ""} />
      </label>
      <label>छायाचित्र मार्ग<input name="photoPath" defaultValue={work?.photoPath ?? ""} /></label>
      <label>छायाचित्र अपलोड<input type="file" name="upload" accept=".png,.jpg,.jpeg,.webp" /></label>
    </>
  );
}

function DocumentFields({ document }: { document?: DocRecord }) {
  return (
    <>
      <label>प्रकार
        <select name="category" defaultValue={document?.category ?? "form"}>
          <option value="form">अर्ज फॉर्म</option>
          <option value="budget">अंदाजपत्रक</option>
          <option value="report">अहवाल</option>
          <option value="tender">निविदा</option>
          <option value="rti">माहिती अधिकार</option>
        </select>
      </label>
      <label>फाइलची भाषा
        <select name="language" defaultValue={document?.language ?? "mr"}>
          <option value="mr">मराठी</option>
          <option value="en">English</option>
          <option value="both">दोन्ही</option>
        </select>
      </label>
      <label>फाइल मार्ग<input name="filePath" defaultValue={document?.filePath ?? ""} /></label>
      <label>फाइल अपलोड<input type="file" name="upload" accept=".pdf,.txt,.png,.jpg,.jpeg,.webp" /></label>
    </>
  );
}

export function Preview({ collection, id }: { collection: string; id: string }) {
  return (
    <div className="stack">
      <p className="warning">पूर्वावलोकन — ही प्रत सार्वजनिक नाही, जोपर्यंत स्थिती प्रसिद्ध नाही.</p>
      <p><a href={`/staff/edit/${collection}/${id}`}>संपादनाकडे परत</a></p>
      {collection === "notices" && getNotice(id) ? <NoticeArticle notice={getNotice(id)!} locale="mr" /> : null}
      {collection === "works" && getWork(id) ? <WorkArticle work={getWork(id)!} locale="mr" /> : null}
      {collection === "documents" && getDocument(id) ? <DocumentArticle document={getDocument(id)!} locale="mr" /> : null}
      {!getNotice(id) && !getWork(id) && !getDocument(id) ? <p>नोंद सापडली नाही.</p> : null}
      <p className="meta">शेवटचे अद्ययावत: {formatDate(
        getNotice(id)?.updatedAt || getWork(id)?.updatedAt || getDocument(id)?.updatedAt || "",
        "mr",
      )}</p>
    </div>
  );
}
