/* ==========================================================================
   คลังข้อสอบอัตนัย & คู่มือสรุปเนื้อหา
   ตำแหน่ง: ผู้ช่วยนักวิชาการคอมพิวเตอร์ (กองยุทธศาสตร์และงบประมาณ)
   เทศบาลนครมาบตาพุด
   ========================================================================== */

window.EXAM_CATEGORIES = [
  { id: 'db-stat', name: '1. ฐานข้อมูล SQL & สถิติข้อมูล', part: 'ส่วนที่ 1' },
  { id: 'network', name: '2. เครือข่ายและแก้ปัญหาเบื้องต้น', part: 'ส่วนที่ 1' },
  { id: 'cyber', name: '3. ความมั่นคงปลอดภัยไซเบอร์', part: 'ส่วนที่ 1' },
  { id: 'dev-api', name: '4. การพัฒนาระบบ เว็บ และ API', part: 'ส่วนที่ 1' },
  { id: 'law-gov', name: '5. กฎหมายดิจิทัลและรัฐบาลดิจิทัล', part: 'ส่วนที่ 2' },
  { id: 'strategy', name: '6. บริบทกองยุทธศาสตร์ฯ & วิเคราะห์ปลายเปิด', part: 'ส่วนที่ 2' }
];

window.EXAM_QUESTIONS = [
  // ===================== หมวด 1: ฐานข้อมูล SQL & สถิติข้อมูล =====================
  {
    id: 1,
    part: 'ส่วนที่ 1',
    category: 'db-stat',
    type: 'เขียนโค้ด SQL',
    difficulty: 'พื้นฐาน',
    isCodeDefault: true,
    points: 10,
    title: 'หากต้องการนับจำนวนประชาชนในตาราง citizens ที่อาศัยอยู่ในตำบลมาบตาพุด และมีอายุตั้งแต่ 60 ปีขึ้นไป เพื่อจัดทำสถิติผู้สูงอายุ จะเขียนคำสั่ง SQL อย่างไร?',
    contextHtml: `<strong>โครงสร้างตาราง <code>citizens</code>:</strong>
<pre><code>citizens (
  citizen_id   INT PRIMARY KEY,
  full_name    VARCHAR(100),
  subdistrict  VARCHAR(50),   -- เช่น 'มาบตาพุด', 'ห้วยโป่ง', 'เนินพระ'
  age          INT,
  registered_at DATE
)</code></pre>`,
    hint: 'ใช้ฟังก์ชันนับแถว <code>COUNT(*)</code> คู่กับเงื่อนไข <code>WHERE</code> โดยเชื่อมเงื่อนไขตำบลและอายุด้วยตัวดำเนินการ <code>AND</code> (ระวังคำว่า "ตั้งแต่ 60 ปีขึ้นไป" ต้องใช้ <code>&gt;=</code>)',
    template: `SELECT ...\nFROM citizens\nWHERE ... AND ...;`,
    keywords: [
      { label: 'SELECT COUNT(*)', patterns: ['select count', 'count(*)'] },
      { label: 'FROM citizens', patterns: ['from citizens'] },
      { label: 'WHERE', patterns: ['where'] },
      { label: "subdistrict = 'มาบตาพุด'", patterns: ['subdistrict', 'มาบตาพุด'] },
      { label: 'AND', patterns: [' and '] },
      { label: 'age >= 60', patterns: ['age >= 60', 'age>=60', '>= 60', '>=60'] }
    ],
    rubric: [
      { id: 'r1', text: 'ใช้คำสั่ง SELECT COUNT(*) (หรือ COUNT(citizen_id)) เพื่อนับจำนวนได้ถูกต้อง', points: 3, autoPatterns: ['select', 'count('] },
      { id: 'r2', text: 'ระบุชื่อตาราง FROM citizens ถูกต้อง', points: 2, autoPatterns: ['from citizens'] },
      { id: 'r3', text: "ระบุเงื่อนไขตำบล subdistrict = 'มาบตาพุด' ถูกต้อง (ใส่เครื่องหมาย single quote ครอบข้อความ)", points: 2, autoPatterns: ['subdistrict', 'มาบตาพุด'] },
      { id: 'r4', text: 'ระบุเงื่อนไขอายุ age >= 60 และเชื่อมด้วย AND ถูกต้อง (ไม่ใช้ > 60)', points: 3, autoPatterns: ['and', '>='] }
    ],
    modelAnswerHtml: `<p>คำสั่ง SQL สำหรับนับจำนวนผู้สูงอายุในตำบลมาบตาพุด:</p>
<pre><code>SELECT COUNT(*) AS elderly_count
FROM citizens
WHERE subdistrict = 'มาบตาพุด'
  AND age >= 60;</code></pre>
<p><strong>คำอธิบายเพิ่มเติม:</strong></p>
<ul>
  <li><code>COUNT(*)</code> ใช้นับจำนวนแถวทั้งหมดที่ตรงเงื่อนไข (สามารถใส่ <code>AS elderly_count</code> เพื่อตั้งชื่อคอลัมน์ผลลัพธ์ให้สื่อความหมาย)</li>
  <li><code>age >= 60</code> หมายถึง "ตั้งแต่ 60 ปีขึ้นไป" (รวมคนอายุ 60 ปีพอดีด้วย)</li>
  <li>ข้อความภาษาไทยใน SQL ต้องครอบด้วยเครื่องหมาย Single Quote (<code>'มาบตาพุด'</code>)</li>
</ul>`,
    modelAnswerPlain: `SELECT COUNT(*) AS elderly_count\nFROM citizens\nWHERE subdistrict = 'มาบตาพุด'\n  AND age >= 60;`,
    proTip: 'โจทย์ SQL ในข้อสอบท้องถิ่นมักดักจุดเล็กๆ เช่น "ตั้งแต่ 60 ปีขึ้นไป" (>= 60) กับ "มากกว่า 60 ปี" (> 60) และการใส่เครื่องหมายคำพูดเดี่ยว (\'...\') รอบค่าข้อความ รวมถึงจบคำสั่งด้วย ; เสมอ'
  },

  {
    id: 2,
    part: 'ส่วนที่ 1',
    category: 'db-stat',
    type: 'เขียนโค้ด SQL',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: true,
    points: 10,
    title: 'จงเขียนคำสั่ง SQL แสดงชื่อชุมชน และงบประมาณรวมของโครงการพัฒนาในปี 2569 แยกตามชุมชน โดยให้แสดงเฉพาะชุมชนที่มีงบประมาณรวมมากกว่า 1,000,000 บาท และเรียงลำดับจากงบประมาณมากไปน้อย (และอธิบายความต่างของ INNER JOIN กับ LEFT JOIN สั้นๆ)',
    contextHtml: `<strong>โครงสร้างตาราง:</strong>
<pre><code>communities (community_id PK, community_name)
projects    (project_id PK, community_id FK, project_name, fiscal_year, budget)</code></pre>`,
    hint: 'ต้องใช้ <code>JOIN</code> เชื่อม 2 ตารางด้วย <code>community_id</code>, กรองปีด้วย <code>WHERE fiscal_year = 2569</code>, จัดกลุ่มด้วย <code>GROUP BY</code>, กรองผลรวมด้วย <code>HAVING SUM(budget) &gt; 1000000</code> และเรียงด้วย <code>ORDER BY ... DESC</code>',
    template: `-- 1. คำสั่ง SQL\nSELECT ...\nFROM communities c\nINNER JOIN projects p ON ...\nWHERE ...\nGROUP BY ...\nHAVING ...\nORDER BY ... DESC;\n\n-- 2. ความแตกต่างของ INNER JOIN และ LEFT JOIN\n- INNER JOIN: ...\n- LEFT JOIN: ...`,
    keywords: [
      { label: 'JOIN / ON', patterns: ['join', ' on '] },
      { label: 'SUM(budget)', patterns: ['sum('] },
      { label: 'WHERE fiscal_year = 2569', patterns: ['where', '2569'] },
      { label: 'GROUP BY', patterns: ['group by'] },
      { label: 'HAVING > 1000000', patterns: ['having', '1000000'] },
      { label: 'ORDER BY ... DESC', patterns: ['order by', 'desc'] },
      { label: 'ความต่าง INNER / LEFT JOIN', patterns: ['inner join', 'left join'] }
    ],
    rubric: [
      { id: 'r1', text: 'เชื่อมตาราง communities และ projects ด้วย JOIN ... ON community_id ได้ถูกต้อง', points: 2, autoPatterns: ['join', 'community_id'] },
      { id: 'r2', text: 'ใช้ SUM(budget) และกรองปีงบประมาณด้วย WHERE fiscal_year = 2569', points: 2, autoPatterns: ['sum(', '2569'] },
      { id: 'r3', text: 'จัดกลุ่มด้วย GROUP BY community_name และกรองเงื่อนไขหลังรวมกลุ่มด้วย HAVING (ไม่ใช่ WHERE)', points: 3, autoPatterns: ['group by', 'having'] },
      { id: 'r4', text: 'เรียงลำดับจากมากไปน้อยด้วย ORDER BY ... DESC', points: 1, autoPatterns: ['order by', 'desc'] },
      { id: 'r5', text: 'อธิบายความต่าง INNER JOIN (ดึงเฉพาะข้อมูลที่ตรงกันทั้ง 2 ตาราง) กับ LEFT JOIN (ดึงตารางซ้ายทั้งหมด แม้ตารางขวาไม่มีข้อมูลจะเป็น NULL)', points: 2, autoPatterns: ['inner join', 'left join'] }
    ],
    modelAnswerHtml: `<p><strong>1. คำสั่ง SQL:</strong></p>
<pre><code>SELECT c.community_name,
       SUM(p.budget) AS total_budget
FROM communities c
INNER JOIN projects p ON c.community_id = p.community_id
WHERE p.fiscal_year = 2569
GROUP BY c.community_name
HAVING SUM(p.budget) > 1000000
ORDER BY total_budget DESC;</code></pre>
<p><strong>2. ความแตกต่างระหว่าง INNER JOIN และ LEFT JOIN:</strong></p>
<ul>
  <li><strong>INNER JOIN:</strong> แสดงเฉพาะแถวที่มีค่าเชื่อมโยงตรงกันทั้งสองตาราง (ชุมชนที่ไม่มีโครงการในปี 2569 จะไม่แสดง)</li>
  <li><strong>LEFT JOIN:</strong> แสดงข้อมูลจากตารางฝั่งซ้าย (<code>communities</code>) ทั้งหมด แม้ชุมชนนั้นจะไม่มีโครงการในตารางฝั่งขวา โดยคอลัมน์จากตารางขวาจะแสดงเป็นค่า <code>NULL</code></li>
</ul>`,
    modelAnswerPlain: `SELECT c.community_name, SUM(p.budget) AS total_budget\nFROM communities c\nINNER JOIN projects p ON c.community_id = p.community_id\nWHERE p.fiscal_year = 2569\nGROUP BY c.community_name\nHAVING SUM(p.budget) > 1000000\nORDER BY total_budget DESC;\n\nความต่าง:\n- INNER JOIN: ดึงเฉพาะข้อมูลที่ตรงกันทั้งสองตาราง\n- LEFT JOIN: ดึงข้อมูลตารางซ้ายทั้งหมด แม้ตารางขวาไม่พบคู่ (แสดงเป็น NULL)`,
    proTip: 'จุดที่กรรมการชอบดูมากคือการใช้ WHERE (กรองก่อนรวมกลุ่ม) คู่กับ HAVING (กรองหลัง GROUP BY/Aggregate เช่น SUM, COUNT) หากใช้ WHERE SUM(...) จะผิดไวยากรณ์ทันที!'
  },

  {
    id: 3,
    part: 'ส่วนที่ 1',
    category: 'db-stat',
    type: 'เขียนโค้ด SQL',
    difficulty: 'ปานกลาง',
    isCodeDefault: true,
    points: 10,
    title: 'จงยกตัวอย่างคำสั่ง SQL จัดการข้อมูล (DML) ทั้ง 3 คำสั่ง ได้แก่ INSERT, UPDATE และ DELETE บนตาราง complaints (เรื่องร้องเรียนประชาชน) พร้อมระบุข้อควรระวังสำคัญในการใช้ UPDATE และ DELETE ในงานจริง',
    contextHtml: `<strong>โครงสร้างตาราง:</strong> <code>complaints (complaint_id PK, topic, subdistrict, status)</code>`,
    hint: 'เขียนคำสั่งเพิ่มข้อมูล 1 แถว (<code>INSERT INTO ... VALUES</code>), แก้ไขสถานะ 1 แถว (<code>UPDATE ... SET ... WHERE</code>), ลบข้อมูล 1 แถว (<code>DELETE FROM ... WHERE</code>) และอธิบายความเสี่ยงหากลืม <code>WHERE</code>',
    template: `-- 1. INSERT\nINSERT INTO complaints (...) VALUES (...);\n\n-- 2. UPDATE\nUPDATE complaints SET ... WHERE ...;\n\n-- 3. DELETE\nDELETE FROM complaints WHERE ...;\n\n-- 4. ข้อควรระวังในการใช้งานจริง\n1) ...\n2) ...`,
    keywords: [
      { label: 'INSERT INTO ... VALUES', patterns: ['insert into', 'values'] },
      { label: 'UPDATE ... SET', patterns: ['update', ' set '] },
      { label: 'DELETE FROM', patterns: ['delete from'] },
      { label: 'WHERE (ป้องกันแก้/ลบทั้งตาราง)', patterns: ['where'] },
      { label: 'Backup / Transaction / SELECT ก่อน', patterns: ['backup', 'สำรอง', 'transaction', 'rollback', 'select'] }
    ],
    rubric: [
      { id: 'r1', text: 'เขียนคำสั่ง INSERT INTO complaints (...) VALUES (...) ถูกต้องตามไวยากรณ์', points: 2, autoPatterns: ['insert into', 'values'] },
      { id: 'r2', text: 'เขียนคำสั่ง UPDATE complaints SET ... WHERE complaint_id = ... ถูกต้อง', points: 2, autoPatterns: ['update', 'set', 'where'] },
      { id: 'r3', text: 'เขียนคำสั่ง DELETE FROM complaints WHERE complaint_id = ... ถูกต้อง', points: 2, autoPatterns: ['delete from', 'where'] },
      { id: 'r4', text: 'ระบุข้อควรระวังสำคัญ: ต้องมีเงื่อนไข WHERE ที่เจาะจง (เช่น PK) เสมอ มิฉะนั้นจะแก้ไขหรือลบข้อมูลทั้งตาราง', points: 2, autoPatterns: ['ทั้งตาราง', 'where', 'ลบทั้งหมด'] },
      { id: 'r5', text: 'เสนอแนวทางป้องกันระดับปฏิบัติงาน เช่น ทดสอบด้วย SELECT ก่อน, ใช้ Transaction (BEGIN/ROLLBACK) หรือสำรองข้อมูล (Backup) / ใช้ Soft Delete', points: 2, autoPatterns: ['backup', 'สำรอง', 'transaction', 'soft delete', 'select'] }
    ],
    modelAnswerHtml: `<p><strong>1. ตัวอย่างคำสั่งจัดการข้อมูล (DML):</strong></p>
<pre><code>-- เพิ่มเรื่องร้องเรียนใหม่
INSERT INTO complaints (complaint_id, topic, subdistrict, status)
VALUES (105, 'ไฟฟ้าส่องสว่างชำรุด', 'มาบตาพุด', 'รอดำเนินการ');

-- อัปเดตสถานะเมื่อแก้ไขเสร็จแล้ว
UPDATE complaints
SET status = 'ดำเนินการแล้วเสร็จ'
WHERE complaint_id = 105;

-- ลบรายการที่บันทึกซ้ำผิดพลาด
DELETE FROM complaints
WHERE complaint_id = 105;</code></pre>
<p><strong>2. ข้อควรระวังสำคัญในการใช้งานจริงในฐานข้อมูลเทศบาล:</strong></p>
<ol>
  <li><strong>ห้ามลืมเงื่อนไข <code>WHERE</code> เด็ดขาด:</strong> หากสั่ง <code>UPDATE</code> หรือ <code>DELETE</code> โดยไม่มี <code>WHERE</code> ที่ระบุ Primary Key ชัดเจน ระบบจะแก้ไขหรือลบข้อมูล<strong>ทุกแถวในตาราง</strong>ทันที</li>
  <li><strong>ตรวจสอบด้วย <code>SELECT</code> ก่อนทุกครั้ง:</strong> นำเงื่อนไข <code>WHERE</code> ไปรันกับ <code>SELECT</code> เพื่อดูจำนวนแถวที่จะถูกกระทบก่อนสั่งแก้/ลบจริง</li>
  <li><strong>ใช้ Transaction &amp; Backup:</strong> ควรครอบด้วย <code>BEGIN TRANSACTION</code> เพื่อสามารถ <code>ROLLBACK</code> ได้หากผิดพลาด และในงานภาครัฐนิยมใช้แนวทาง <strong>Soft Delete</strong> (เพิ่มคอลัมน์ <code>is_deleted</code>) แทนการลบถาวรเพื่อเก็บประวัติตรวจสอบย้อนหลังได้</li>
</ol>`,
    modelAnswerPlain: `INSERT INTO complaints (complaint_id, topic, subdistrict, status) VALUES (105, 'ไฟฟ้าส่องสว่างชำรุด', 'มาบตาพุด', 'รอดำเนินการ');\nUPDATE complaints SET status = 'ดำเนินการแล้วเสร็จ' WHERE complaint_id = 105;\nDELETE FROM complaints WHERE complaint_id = 105;\nข้อควรระวัง: ต้องระบุ WHERE ด้วย PK เสมอ ทดสอบด้วย SELECT ก่อน ใช้ Transaction/Backup และพิจารณา Soft Delete เพื่อตรวจสอบย้อนหลัง`,
    proTip: 'การกล่าวถึง "Soft Delete" และ "Audit/การตรวจสอบย้อนหลัง" จะแสดงให้กรรมการเห็นว่าคุณเข้าใจบริบทงานราชการที่ข้อมูลสำคัญไม่สามารถลบหายไปเฉยๆ ได้'
  },

  {
    id: 4,
    part: 'ส่วนที่ 1',
    category: 'db-stat',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายความหมายและหน้าที่ของ Primary Key (PK), Foreign Key (FK) และหลักการ Normalization (1NF, 2NF, 3NF) ว่าช่วยลดปัญหาความซ้ำซ้อนของข้อมูลในฐานข้อมูลเทศบาลได้อย่างไร?',
    contextHtml: '',
    hint: 'แบ่งคำตอบเป็น 3 ส่วน: (1) นิยาม PK และ FK พร้อมตัวอย่าง (2) อธิบาย 1NF → 2NF → 3NF ให้ชัดเจน (3) สรุปประโยชน์ต่อฐานข้อมูลสถิติของกองยุทธศาสตร์ฯ (ลด Data Redundancy & Anomalies)',
    template: `1. ความหมายและหน้าที่ของ Key\n- Primary Key (PK): ...\n- Foreign Key (FK): ...\n\n2. หลักการ Normalization\n- 1NF: ...\n- 2NF: ...\n- 3NF: ...\n\n3. ประโยชน์ต่อการจัดเก็บข้อมูลเทศบาล\n- ...`,
    keywords: [
      { label: 'Primary Key (ห้ามซ้ำ / ไม่เป็น NULL)', patterns: ['primary key', 'ไม่ซ้ำ', 'ห้ามซ้ำ', 'null'] },
      { label: 'Foreign Key (เชื่อมความสัมพันธ์ตาราง)', patterns: ['foreign key', 'เชื่อม', 'อ้างอิง'] },
      { label: '1NF (ค่าเดียว / Atomic)', patterns: ['1nf', 'ค่าเดียว', 'atomic', 'ไม่ซ้ำซ้อนในช่องเดียว'] },
      { label: '2NF (ขึ้นกับ PK ทั้งหมด / Partial Dependency)', patterns: ['2nf', 'partial', 'ขึ้นกับ pk ทั้งหมด', 'คีย์หลักทั้งหมด'] },
      { label: '3NF (ตัด Transitive Dependency)', patterns: ['3nf', 'transitive', 'คอลัมน์ที่ไม่ใช่คีย์'] },
      { label: 'ลดความซ้ำซ้อน / Anomaly', patterns: ['ซ้ำซ้อน', 'redundancy', 'anomaly', 'ถูกต้องตรงกัน'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบาย Primary Key (คีย์หลักระบุแถวไม่ซ้ำกันและห้ามเป็น NULL) และ Foreign Key (คีย์นอกใช้อ้างอิงเชื่อมความสัมพันธ์กับ PK อีกตาราง) ถูกต้อง', points: 3, autoPatterns: ['primary key', 'foreign key'] },
      { id: 'r2', text: 'อธิบาย 1NF ได้ถูกต้อง (ทุกช่องเก็บค่าเดียว Atomic Value ไม่มีกลุ่มข้อมูลซ้ำในเซลล์เดียว)', points: 2, autoPatterns: ['1nf'] },
      { id: 'r3', text: 'อธิบาย 2NF ได้ถูกต้อง (เป็น 1NF และคอลัมน์ที่ไม่ใช่คีย์ต้องขึ้นตรงต่อ PK ทั้งหมด ไม่มี Partial Dependency)', points: 2, autoPatterns: ['2nf'] },
      { id: 'r4', text: 'อธิบาย 3NF ได้ถูกต้อง (เป็น 2NF และไม่มีคอลัมน์ที่ไม่ใช่คีย์พึ่งพากันเอง หรือไม่มี Transitive Dependency)', points: 2, autoPatterns: ['3nf'] },
      { id: 'r5', text: 'เชื่อมโยงประโยชน์ต่อหน่วยงาน (ลดข้อมูลซ้ำซ้อน ป้องกันข้อมูลขัดแย้งเมื่อแก้ไข ประหยัดพื้นที่จัดเก็บ)', points: 1, autoPatterns: ['ซ้ำซ้อน', 'redundancy', 'แก้ไข'] }
    ],
    modelAnswerHtml: `<p><strong>1. Primary Key (PK) และ Foreign Key (FK):</strong></p>
<ul>
  <li><strong>Primary Key (คีย์หลัก):</strong> คอลัมน์ (หรือกลุ่มคอลัมน์) ที่ใช้ระบุตัวตนของข้อมูลแต่ละแถวในตารางให้ไม่ซ้ำกัน (Unique) และห้ามเป็นค่าว่าง (NOT NULL) เช่น <code>citizen_id</code> หรือ <code>project_id</code></li>
  <li><strong>Foreign Key (คีย์นอก):</strong> คอลัมน์ในตารางหนึ่งที่อ้างอิงไปยัง Primary Key ของอีกตารางหนึ่ง เพื่อเชื่อมโยงความสัมพันธ์และรักษาความถูกต้องของข้อมูล (Referential Integrity) เช่น <code>community_id</code> ในตารางโครงการที่อ้างอิงไปยังตารางชุมชน</li>
</ul>
<p><strong>2. หลักการ Normalization (การทำให้เป็นบรรทัดฐาน):</strong></p>
<ol>
  <li><strong>1NF (First Normal Form):</strong> ข้อมูลในแต่ละช่องต้องเป็นค่าเดี่ยว (Atomic Value) ไม่เก็บหลายค่าคั่นด้วยจุลภาคในช่องเดียว และทุกแถวต้องมีคีย์หลักระบุตัวตนได้</li>
  <li><strong>2NF (Second Normal Form):</strong> ต้องผ่าน 1NF และทุกคอลัมน์ที่ไม่ใช่คีย์ต้องขึ้นตรงต่อ Primary Key <strong>ทั้งหมด</strong> (ขจัด Partial Dependency กรณีคีย์หลักแบบผสม)</li>
  <li><strong>3NF (Third Normal Form):</strong> ต้องผ่าน 2NF และคอลัมน์ที่ไม่ใช่คีย์ต้องไม่ขึ้นต่อคอลัมน์ที่ไม่ใช่คีย์ด้วยกันเอง (ขจัด Transitive Dependency) เช่น แยกรหัสชุมชนและชื่อประธานชุมชนออกเป็นอีกตาราง</li>
</ol>
<p><strong>3. ประโยชน์ต่องานฐานข้อมูลเทศบาล:</strong> ช่วยลดความซ้ำซ้อนของข้อมูล (Data Redundancy) ป้องกันปัญหาข้อมูลไม่ตรงกันเมื่อต้องเพิ่ม แก้ไข หรือลบข้อมูล (Insert/Update/Delete Anomalies) ทำให้ข้อมูลสถิติของกองยุทธศาสตร์ฯ มีความน่าเชื่อถือสูงสุด</p>`,
    modelAnswerPlain: `1. PK: คีย์หลักระบุแถวไม่ซ้ำและไม่เป็น NULL / FK: คีย์นอกเชื่อมโยงกับ PK อีกตาราง\n2. Normalization:\n- 1NF: ค่าเดียวในแต่ละช่อง (Atomic)\n- 2NF: ผ่าน 1NF และไม่มี Partial Dependency\n- 3NF: ผ่าน 2NF และไม่มี Transitive Dependency\n3. ประโยชน์: ลดความซ้ำซ้อน ป้องกันข้อมูลขัดแย้งเวลาอัปเดต/ลบ ทำให้สถิติหน่วยงานแม่นยำ`,
    proTip: 'จำคีย์ลัด 3 บรรทัดก่อนเข้าห้องสอบ: "1NF = Atomic ค่าเดียว, 2NF = ตัด Partial, 3NF = ตัด Transitive" ถ้ามีเวลาให้ยกตัวอย่างสั้นๆ เช่น แยกตารางชุมชนออกจากตารางโครงการ จะได้คะแนนเต็มง่ายมาก'
  },

  {
    id: 5,
    part: 'ส่วนที่ 1',
    category: 'db-stat',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายความแตกต่างระหว่าง Data (ข้อมูลดิบ) กับ Information (สารสนเทศ) และหากต้องนำเสนอสถิติงบประมาณและการร้องเรียนของประชาชนให้ผู้บริหารเทศบาลเข้าใจง่ายและรวดเร็ว คุณจะเลือกใช้เครื่องมือและออกแบบการนำเสนออย่างไร?',
    contextHtml: '',
    hint: 'เริ่มจากนิยาม Data vs Information พร้อมตัวอย่างจริงในเทศบาล จากนั้นเสนอการทำ Dashboard ด้วย Power BI หรือ Looker Studio พร้อมระบุองค์ประกอบภาพ (KPI Card, กราฟแท่ง/เส้น, แผนที่/ตารางพื้นที่, ตัวกรอง Filter)',
    template: `1. ความแตกต่างระหว่าง Data และ Information\n- Data (ข้อมูลดิบ): ...\n- Information (สารสนเทศ): ...\n\n2. เครื่องมือและแนวทางออกแบบการนำเสนอให้ผู้บริหาร\n- เครื่องมือที่ใช้: ...\n- องค์ประกอบของ Dashboard:\n  1) ...\n  2) ...\n  3) ...\n\n3. ประโยชน์ต่อการตัดสินใจของผู้บริหารเทศบาล\n- ...`,
    keywords: [
      { label: 'Data (ข้อมูลดิบ ยังไม่ประมวลผล)', patterns: ['ข้อมูลดิบ', 'ยังไม่ประมวลผล', 'data'] },
      { label: 'Information (ผ่านการประมวลผล มีความหมาย)', patterns: ['สารสนเทศ', 'ประมวลผล', 'ตัดสินใจ', 'information'] },
      { label: 'Dashboard', patterns: ['dashboard', 'แดชบอร์ด'] },
      { label: 'Power BI / Looker Studio', patterns: ['power bi', 'looker studio', 'tableau'] },
      { label: 'KPI Card / ตัวเลขสรุปสำคัญ', patterns: ['kpi', 'card', 'ตัวเลขสำคัญ', 'สรุปภาพรวม'] },
      { label: 'กราฟเปรียบเทียบ / แผนที่พื้นที่ / Filter', patterns: ['กราฟแท่ง', 'กราฟเส้น', 'แผนที่', 'filter', 'ตัวกรอง', 'แนวโน้ม'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบายความต่างระหว่าง Data (ข้อมูลดิบที่ยังไม่ผ่านการประมวลผล) กับ Information (ข้อมูลที่ผ่านการประมวลผล/สรุปแล้ว นำไปตัดสินใจได้) พร้อมยกตัวอย่างได้', points: 3, autoPatterns: ['ข้อมูลดิบ', 'ประมวลผล'] },
      { id: 'r2', text: 'ระบุเครื่องมือ Data Visualization ที่เหมาะสม เช่น Power BI หรือ Looker Studio เพื่อสร้าง Dashboard', points: 2, autoPatterns: ['dashboard', 'power bi', 'looker'] },
      { id: 'r3', text: 'ออกแบบองค์ประกอบ Dashboard ชัดเจน เช่น KPI Card (สรุปยอดรวม/ร้อยละเบิกจ่าย), กราฟแท่ง/เส้น (เทียบช่วงเวลา/หมวดหมู่), แผนที่หรือตารางเจาะจงรายชุมชน', points: 3, autoPatterns: ['kpi', 'กราฟ', 'แผนที่'] },
      { id: 'r4', text: 'ระบุความสามารถเชิงโต้ตอบ (Interactive Filter เช่น เลือกปีงบประมาณ/ตำบล/สถานะ) และสรุปประโยชน์ในการตัดสินใจของผู้บริหารได้ทันที', points: 2, autoPatterns: ['ตัดสินใจ', 'filter', 'ตัวกรอง', 'รวดเร็ว'] }
    ],
    modelAnswerHtml: `<p><strong>1. ความแตกต่างระหว่าง Data กับ Information:</strong></p>
<ul>
  <li><strong>Data (ข้อมูลดิบ):</strong> ข้อเท็จจริงหรือตัวเลขที่เก็บรวบรวมมาแต่ยังไม่ผ่านการประมวลผล ยังไม่สามารถสื่อความหมายเชิงบริหารได้ทันที เช่น รายการเบิกจ่ายรายใบเสร็จ หรือบันทึกคำร้องเรียนทีละรายการ</li>
  <li><strong>Information (สารสนเทศ):</strong> ข้อมูลที่ผ่านการจัดกลุ่ม คำนวณ วิเคราะห์ และเรียบเรียงจนมีความหมาย สามารถนำไปใช้วางแผนและตัดสินใจได้ เช่น "ร้อยละการเบิกจ่ายงบประมาณไตรมาส 2 อยู่ที่ 68% และตำบลมาบตาพุดมีเรื่องร้องเรียนด้านไฟฟ้าส่องสว่างมากที่สุดคิดเป็น 40%"</li>
</ul>
<p><strong>2. แนวทางและเครื่องมือการนำเสนอให้ผู้บริหาร:</strong></p>
<p>จัดทำ <strong>Executive Dashboard แบบ Interactive</strong> โดยใช้เครื่องมือ Data Visualization เช่น <strong>Microsoft Power BI</strong> หรือ <strong>Google Looker Studio</strong> โดยออกแบบองค์ประกอบจากภาพรวมลงสู่รายละเอียด ดังนี้:</p>
<ol>
  <li><strong>KPI Cards (ส่วนบนสุด):</strong> แสดงตัวเลขสำคัญทันที เช่น งบประมาณอนุมัติ, ยอดเบิกจ่ายสะสม (%), จำนวนเรื่องร้องเรียนทั้งหมด และอัตราการแก้ไขแล้วเสร็จ</li>
  <li><strong>กราฟแท่ง / กราฟเส้น (Bar &amp; Line Chart):</strong> เปรียบเทียบงบประมาณและจำนวนเรื่องร้องเรียนตามหมวดหมู่ (เช่น ถนน, น้ำ, ขยะ, ไฟฟ้า) และดูแนวโน้มรายเดือน/รายปี</li>
  <li><strong>แผนที่หรือตารางเจาะจงพื้นที่ (Geo Map / Drill-down Table):</strong> แสดงจุดที่มีการร้องเรียนหนาแน่นรายชุมชน/ตำบลในเขตเทศบาลนครมาบตาพุด</li>
  <li><strong>ตัวกรองข้อมูล (Slicers/Filters):</strong> ให้ผู้บริหารกดเลือกดูเฉพาะปีงบประมาณ กองที่รับผิดชอบ หรือสถานะงานได้แบบเรียลไทม์</li>
</ol>
<p><strong>3. ประโยชน์ต่อหน่วยงาน:</strong> ลดเวลาการอ่านรายงานเอกสารหนาๆ ช่วยให้ผู้บริหารเห็นแนวโน้มปัญหาเร่งด่วน ติดตามผลเบิกจ่ายตาม KPI และจัดสรรงบประมาณได้อย่างแม่นยำและโปร่งใส</p>`,
    modelAnswerPlain: `1. Data = ข้อมูลดิบยังไม่ประมวลผล / Information = ข้อมูลที่ประมวลผลแล้วใช้ตัดสินใจได้\n2. แนวทางนำเสนอ: ทำ Dashboard ด้วย Power BI หรือ Looker Studio ประกอบด้วย (1) KPI Card ตัวเลขสำคัญ (2) กราฟแท่ง/เส้นเทียบหมวดหมู่และช่วงเวลา (3) แผนที่/ตารางรายชุมชน (4) Filter เลือกดูรายปี/รายกองได้ทันที\n3. ประโยชน์: ผู้บริหารเห็นภาพรวมและแนวโน้มได้รวดเร็ว ตัดสินใจจัดสรรงบประมาณได้ตรงจุด`,
    proTip: 'โจทย์ข้อนี้ตรงกับเนื้องาน "งานสถิติข้อมูลและสารสนเทศ กองยุทธศาสตร์และงบประมาณ" มากที่สุด ควรเน้นคำว่า "Dashboard", "KPI Card", "Drill-down รายชุมชน" และ "Data-driven Decision"'
  },

  {
    id: 6,
    part: 'ส่วนที่ 1',
    category: 'db-stat',
    type: 'สูตร Excel & วิเคราะห์',
    difficulty: 'ปานกลาง',
    isCodeDefault: true,
    points: 10,
    title: 'ในงานวิเคราะห์สถิติประชากรและงบประมาณด้วย Microsoft Excel จงอธิบายการใช้งานและยกตัวอย่างสูตรหรือเครื่องมือต่อไปนี้: (1) XLOOKUP หรือ VLOOKUP (2) INDEX/MATCH (3) SUMIFS และ COUNTIFS (4) Pivot Table',
    contextHtml: `<strong>บริบทตัวอย่าง:</strong> มีชีต <code>Projects</code> เก็บคอลัมน์ A=รหัสชุมชน, B=ตำบล, C=ปีงบประมาณ, D=งบประมาณ(บาท) และชีต <code>Communities</code> เก็บ A=รหัสชุมชน, B=ชื่อชุมชน`,
    hint: 'อธิบายหน้าที่ของแต่ละเครื่องมือให้ครบทั้ง 4 ข้อ พร้อมเขียนตัวอย่างโครงสร้างสูตรสั้นๆ เช่น <code>=SUMIFS(ช่วงผลรวม, ช่วงเงื่อนไข1, เงื่อนไข1, ...)</code> และบอกข้อดีของ XLOOKUP/INDEX-MATCH เหนือ VLOOKUP',
    template: `1. VLOOKUP / XLOOKUP:\n- หน้าที่: ...\n- ตัวอย่างสูตร: =XLOOKUP(...)\n\n2. INDEX / MATCH:\n- หน้าที่: ...\n- ตัวอย่างสูตร: =INDEX(..., MATCH(...))\n\n3. SUMIFS และ COUNTIFS:\n- หน้าที่: ...\n- ตัวอย่างสูตร: =SUMIFS(...) / =COUNTIFS(...)\n\n4. Pivot Table:\n- หน้าที่และประโยชน์ในงานกองยุทธศาสตร์ฯ: ...`,
    keywords: [
      { label: 'VLOOKUP / XLOOKUP', patterns: ['vlookup', 'xlookup'] },
      { label: 'INDEX / MATCH', patterns: ['index', 'match'] },
      { label: 'SUMIFS (รวมหลายเงื่อนไข)', patterns: ['sumifs'] },
      { label: 'COUNTIFS (นับหลายเงื่อนไข)', patterns: ['countifs'] },
      { label: 'Pivot Table (สรุปตารางไขว้)', patterns: ['pivot'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบาย VLOOKUP / XLOOKUP สำหรับค้นหาและดึงข้อมูลข้ามตารางได้ถูกต้อง (และชี้ข้อดี XLOOKUP เช่น ค้นหาซ้ายไปขวาหรือขวาไปซ้ายได้)', points: 2.5, autoPatterns: ['vlookup', 'xlookup'] },
      { id: 'r2', text: 'อธิบาย INDEX/MATCH สำหรับค้นหาแบบยืดหยุ่น (MATCH หาตำแหน่งแถว, INDEX ดึงค่าตามตำแหน่ง) ได้ถูกต้อง', points: 2.5, autoPatterns: ['index', 'match'] },
      { id: 'r3', text: 'อธิบายและยกตัวอย่าง SUMIFS (หาผลรวมหลายเงื่อนไข) และ COUNTIFS (นับจำนวนหลายเงื่อนไข) ได้ถูกต้อง', points: 2.5, autoPatterns: ['sumifs', 'countifs'] },
      { id: 'r4', text: 'อธิบายการใช้ Pivot Table ในการสรุปตารางสถิติหลายมิติอย่างรวดเร็วโดยไม่ต้องเขียนสูตรซับซ้อน', points: 2.5, autoPatterns: ['pivot'] }
    ],
    modelAnswerHtml: `<ol>
  <li><strong>VLOOKUP / XLOOKUP (การค้นหาและเชื่อมข้อมูลข้ามตาราง):</strong>
    <ul>
      <li>ใช้ดึงชื่อชุมชนจากชีต <code>Communities</code> มาใส่ในชีต <code>Projects</code> โดยอ้างอิงรหัสชุมชน</li>
      <li>ตัวอย่าง: <code>=XLOOKUP(A2, Communities!A:A, Communities!B:B, "ไม่พบข้อมูล")</code> หรือ <code>=VLOOKUP(A2, Communities!A:B, 2, FALSE)</code></li>
      <li><em>ข้อดีของ XLOOKUP:</em> ค้นหาได้ทั้งซ้ายและขวา ไม่พังเมื่อมีการแทรกคอลัมน์ และกำหนดข้อความเมื่อไม่พบค่าได้ในตัว</li>
    </ul>
  </li>
  <li><strong>INDEX / MATCH (การค้นหาแบบยืดหยุ่นสูง):</strong>
    <ul>
      <li><code>MATCH</code> ใช้หาลำดับตำแหน่งแถวที่ตรงกับเงื่อนไข ส่วน <code>INDEX</code> ใช้ดึงค่าจากตำแหน่งนั้น ใช้แทน VLOOKUP ใน Excel รุ่นเก่าเมื่อคอลัมน์ผลลัพธ์อยู่ทางซ้าย</li>
      <li>ตัวอย่าง: <code>=INDEX(Communities!B:B, MATCH(A2, Communities!A:A, 0))</code></li>
    </ul>
  </li>
  <li><strong>SUMIFS และ COUNTIFS (คำนวณแบบหลายเงื่อนไข):</strong>
    <ul>
      <li><strong>SUMIFS:</strong> หาผลรวมงบประมาณเฉพาะตำบลมาบตาพุดในปี 2569<br><code>=SUMIFS(D:D, B:B, "มาบตาพุด", C:C, 2569)</code></li>
      <li><strong>COUNTIFS:</strong> นับจำนวนโครงการเฉพาะตำบลมาบตาพุดในปี 2569<br><code>=COUNTIFS(B:B, "มาบตาพุด", C:C, 2569)</code></li>
    </ul>
  </li>
  <li><strong>Pivot Table (ตารางสรุปผลอัตโนมัติ):</strong>
    <ul>
      <li>เครื่องมือสรุปข้อมูลขนาดใหญ่แบบลากวาง (Rows, Columns, Values, Filters) เช่น สรุปผลรวมงบประมาณและจำนวนโครงการแยกตามตำบลและปีงบประมาณได้ภายในไม่กี่วินาที ลดข้อผิดพลาดจากการคำนวณมือ และเชื่อมสร้าง Pivot Chart เพื่อทำรายงานผู้บริหารได้ทันที</li>
    </ul>
  </li>
</ol>`,
    modelAnswerPlain: `1. VLOOKUP/XLOOKUP: ค้นหาดึงข้อมูลข้ามตาราง เช่น =XLOOKUP(A2, Communities!A:A, Communities!B:B, "ไม่พบ")\n2. INDEX/MATCH: MATCH หาตำแหน่ง, INDEX ดึงค่า เช่น =INDEX(Communities!B:B, MATCH(A2, Communities!A:A, 0))\n3. SUMIFS/COUNTIFS: รวม/นับหลายเงื่อนไข เช่น =SUMIFS(D:D, B:B, "มาบตาพุด", C:C, 2569)\n4. Pivot Table: สรุปตารางสถิติหลายมิติแบบรวดเร็ว ไม่ต้องเขียนสูตรซ้ำซ้อน`,
    proTip: 'ข้อควรระวังในการเขียนสูตร SUMIFS คือ "ช่วงที่ต้องการบวก (sum_range) อยู่ตัวแรกสุด" ต่างจาก SUMIF ที่ sum_range อยู่ท้ายสุด และใน VLOOKUP ต้องใส่ FALSE หรือ 0 เพื่อให้จับคู่ตรงตัว (Exact Match)'
  },

  // ===================== หมวด 2: เครือข่ายและแก้ปัญหาเบื้องต้น =====================
  {
    id: 7,
    part: 'ส่วนที่ 1',
    category: 'network',
    type: 'อัตนัยสั้น',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายแบบจำลอง OSI Model ทั้ง 7 ชั้น (Layer 1 ถึง Layer 7) โดยเน้นอธิบายหน้าที่ โปรโตคอล หรืออุปกรณ์ที่เกี่ยวข้องในชั้น Physical, Data Link, Network, Transport และ Application ให้ชัดเจน',
    contextHtml: '',
    hint: 'เรียงลำดับให้ถูกต้องจากชั้น 1 ไป 7 (หรือ 7 ลง 1) จำสูตรย่อ "Please Do Not Throw Sausage Pizza Away" — ระบุอุปกรณ์/โปรโตคอลคู่กัน เช่น Layer 2=Switch/MAC, Layer 3=Router/IP, Layer 4=TCP/UDP, Layer 7=HTTP/DNS',
    template: `OSI Model 7 Layer (จากล่างขึ้นบน):\nLayer 1 - Physical: ...\nLayer 2 - Data Link: ...\nLayer 3 - Network: ...\nLayer 4 - Transport: ...\nLayer 5 - Session: ...\nLayer 6 - Presentation: ...\nLayer 7 - Application: ...`,
    keywords: [
      { label: 'Layer 1 Physical (สาย/สัญญาณ/Bit)', patterns: ['physical', 'bit', 'สายแลน', 'สัญญาณ'] },
      { label: 'Layer 2 Data Link (MAC / Switch / Frame)', patterns: ['data link', 'mac', 'switch', 'frame'] },
      { label: 'Layer 3 Network (IP / Router / Packet)', patterns: ['network', 'router', 'packet', 'ip'] },
      { label: 'Layer 4 Transport (TCP/UDP / Port)', patterns: ['transport', 'tcp', 'udp', 'segment'] },
      { label: 'Layer 5 Session', patterns: ['session'] },
      { label: 'Layer 6 Presentation (เข้ารหัส/รูปแบบข้อมูล)', patterns: ['presentation', 'เข้ารหัส', 'encryption'] },
      { label: 'Layer 7 Application (HTTP/DNS/ผู้ใช้)', patterns: ['application', 'http', 'dns', 'smtp'] }
    ],
    rubric: [
      { id: 'r1', text: 'ระบุชื่อครบทั้ง 7 ชั้น เรียงลำดับถูกต้อง (Physical, Data Link, Network, Transport, Session, Presentation, Application)', points: 2, autoPatterns: ['physical', 'data link', 'network', 'transport', 'session', 'presentation', 'application'] },
      { id: 'r2', text: 'อธิบาย Layer 1 (Physical: สัญญาณไฟฟ้า/แสง, บิต, สาย LAN/Hub) และ Layer 2 (Data Link: MAC Address, Frame, Switch) ถูกต้อง', points: 2, autoPatterns: ['mac', 'switch', 'physical'] },
      { id: 'r3', text: 'อธิบาย Layer 3 (Network: IP Address, Routing หาเส้นทาง, Packet, Router) ถูกต้อง', points: 2, autoPatterns: ['router', 'ip', 'เส้นทาง'] },
      { id: 'r4', text: 'อธิบาย Layer 4 (Transport: TCP/UDP, ควบคุมความถูกต้อง/ส่งข้อมูลต้นทาง-ปลายทาง, Port/Segment) ถูกต้อง', points: 2, autoPatterns: ['tcp', 'udp'] },
      { id: 'r5', text: 'อธิบาย Layer 5 (Session), Layer 6 (Presentation: แปลงรูปแบบ/เข้ารหัส SSL-TLS) และ Layer 7 (Application: HTTP/HTTPS/DNS/SMTP ติดต่อผู้ใช้) ถูกต้อง', points: 2, autoPatterns: ['http', 'dns', 'presentation'] }
    ],
    modelAnswerHtml: `<p>แบบจำลอง <strong>OSI Model (Open Systems Interconnection)</strong> แบ่งการสื่อสารเครือข่ายออกเป็น 7 ชั้น ดังนี้:</p>
<ol>
  <li><strong>Layer 1 — Physical Layer:</strong> รับ-ส่งข้อมูลในรูปบิต (0, 1) ผ่านสื่อนำสัญญาณไฟฟ้า แสง หรือคลื่นวิทยุ (อุปกรณ์: สาย UTP/Fiber, Hub, Repeater)</li>
  <li><strong>Layer 2 — Data Link Layer:</strong> จัดกลุ่มข้อมูลเป็น Frame ระบุตัวตนอุปกรณ์ในวง LAN ด้วย <strong>MAC Address</strong> และตรวจจับข้อผิดพลาดเบื้องต้น (อุปกรณ์: Switch, Bridge, การ์ดแลน NIC)</li>
  <li><strong>Layer 3 — Network Layer:</strong> กำหนดที่อยู่เชิงตรรกะด้วย <strong>IP Address</strong> และเลือกเส้นทางการส่งข้อมูล (Routing) ข้ามเครือข่ายในรูป Packet (อุปกรณ์: Router, Layer 3 Switch / โปรโตคอล: IP, ICMP)</li>
  <li><strong>Layer 4 — Transport Layer:</strong> ควบคุมการส่งข้อมูลแบบ End-to-End แบ่งเป็น Segment และกำหนดหมายเลข Port (โปรโตคอล: <strong>TCP</strong> เน้นความถูกต้องครบถ้วน เช่น เว็บ/อีเมล และ <strong>UDP</strong> เน้นความเร็ว เช่น วิดีโอคอล/DNS)</li>
  <li><strong>Layer 5 — Session Layer:</strong> จัดการสร้าง ควบคุม และปิดการเชื่อมต่อ (Session) ระหว่างแอปพลิเคชันต้นทางและปลายทาง</li>
  <li><strong>Layer 6 — Presentation Layer:</strong> แปลงรูปแบบข้อมูล (Encoding เช่น UTF-8, JPEG), บีบอัดข้อมูล (Compression) และการเข้ารหัส/ถอดรหัส (Encryption เช่น TLS/SSL)</li>
  <li><strong>Layer 7 — Application Layer:</strong> ชั้นที่ใกล้ชิดกับผู้ใช้และซอฟต์แวร์มากที่สุด ให้บริการโปรโตคอลระดับแอปพลิเคชัน เช่น <strong>HTTP/HTTPS, DNS, SMTP, FTP</strong></li>
</ol>`,
    modelAnswerPlain: `OSI 7 Layer:\n1. Physical: สัญญาณ/Bit/สายแลน/Hub\n2. Data Link: Frame/MAC Address/Switch\n3. Network: Packet/IP Address/Routing/Router\n4. Transport: Segment/TCP & UDP/Port\n5. Session: สร้าง-ควบคุม-ปิด Session\n6. Presentation: แปลงรูปแบบ บีบอัด เข้ารหัสข้อมูล\n7. Application: ติดต่อซอฟต์แวร์ผู้ใช้ (HTTP/HTTPS, DNS, SMTP, FTP)`,
    proTip: 'เวลาตอบข้อสอบอัตนัยเรื่อง OSI Model ให้ใส่ "หน่วยข้อมูล (Bit/Frame/Packet/Segment) + ตัวอย่างอุปกรณ์หรือโปรโตคอล" กำกับไว้ทุกชั้น จะดูแม่นยำและได้คะแนนเต็มแน่นอน'
  },

  {
    id: 8,
    part: 'ส่วนที่ 1',
    category: 'network',
    type: 'อัตนัยสั้น',
    difficulty: 'พื้นฐาน',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายหน้าที่และความสัมพันธ์ของ IPv4, Subnet Mask, Default Gateway, DHCP และ DNS เมื่อเครื่องคอมพิวเตอร์ของเจ้าหน้าที่ในสำนักงานเทศบาลเปิดเว็บไซต์ราชการ',
    contextHtml: '',
    hint: 'อธิบายความหมายของทั้ง 5 คำ แล้วเชื่อมโยงเป็นลำดับเหตุการณ์ตั้งแต่เปิดเครื่องรับ IP อัตโนมัติ (DHCP) → แปลงชื่อเว็บเป็น IP (DNS) → เช็ควงแลน (Subnet Mask) → ส่งออกนอกเครือข่าย (Gateway)',
    template: `1. หน้าที่ของแต่ละองค์ประกอบ\n- IPv4: ...\n- Subnet Mask: ...\n- Default Gateway: ...\n- DHCP: ...\n- DNS: ...\n\n2. ความสัมพันธ์เมื่อเจ้าหน้าที่เปิดเว็บไซต์\n- ...`,
    keywords: [
      { label: 'IPv4 (32 บิต ระบุตัวตนเครื่อง)', patterns: ['ipv4', '32', 'ที่อยู่', 'ระบุตัวตน'] },
      { label: 'Subnet Mask (แยก Network ID / Host ID)', patterns: ['subnet mask', 'network id', 'host id', 'แบ่งเครือข่าย', 'วงเดียวกัน'] },
      { label: 'Default Gateway (ทางออกนอกวงแลน/Router)', patterns: ['gateway', 'ทางออก', 'router', 'นอกเครือข่าย'] },
      { label: 'DHCP (แจก IP อัตโนมัติ)', patterns: ['dhcp', 'แจก ip', 'อัตโนมัติ'] },
      { label: 'DNS (แปลงชื่อโดเมนเป็น IP)', patterns: ['dns', 'แปลงชื่อ', 'โดเมน', 'domain'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบาย IPv4 (หมายเลขประจำเครื่อง 32 บิต เช่น 192.168.1.10) และ Subnet Mask (ตัวแบ่งส่วน Network ID กับ Host ID) ได้ถูกต้อง', points: 3, autoPatterns: ['ipv4', 'subnet mask'] },
      { id: 'r2', text: 'อธิบาย Default Gateway (IP ของ Router ที่เป็นประตูส่งข้อมูลออกนอกวง LAN ไปยังอินเทอร์เน็ต/เครือข่ายอื่น)', points: 2, autoPatterns: ['gateway', 'router'] },
      { id: 'r3', text: 'อธิบาย DHCP (บริการแจก IP, Subnet Mask, Gateway, DNS ให้เครื่องลูกข่ายอัตโนมัติ)', points: 2, autoPatterns: ['dhcp', 'อัตโนมัติ'] },
      { id: 'r4', text: 'อธิบาย DNS (ระบบแปลงชื่อโดเมน เช่น mtp.go.th ให้เป็นหมายเลข IP Address)', points: 2, autoPatterns: ['dns', 'โดเมน'] },
      { id: 'r5', text: 'เชื่อมโยงลำดับการทำงานร่วมกันเมื่อเปิดเว็บไซต์ได้อย่างเป็นเหตุเป็นผล', points: 1, autoPatterns: ['เว็บไซต์', 'เชื่อมต่อ', 'ขั้นตอน'] }
    ],
    modelAnswerHtml: `<p><strong>1. หน้าที่ขององค์ประกอบทั้ง 5 ส่วน:</strong></p>
<ul>
  <li><strong>IPv4:</strong> หมายเลขประจำตัวเครื่องคอมพิวเตอร์ในเครือข่าย ขนาด 32 บิต แบ่งเป็น 4 ชุด (เช่น <code>192.168.10.25</code>) ใช้ระบุต้นทางและปลายทางของการสื่อสาร</li>
  <li><strong>Subnet Mask:</strong> ตัวกำหนดขอบเขตของเครือข่าย (เช่น <code>255.255.255.0</code>) เพื่อแยกส่วน <em>Network ID</em> และ <em>Host ID</em> ทำให้เครื่องรู้ว่าปลายทางอยู่ในวง LAN เดียวกันหรือไม่</li>
  <li><strong>Default Gateway:</strong> หมายเลข IP ของ Router ประจำวงเครือข่าย ทำหน้าที่เป็น "ประตูทางออก" เมื่อต้องการส่งข้อมูลไปยังเครือข่ายภายนอกหรืออินเทอร์เน็ต</li>
  <li><strong>DHCP (Dynamic Host Configuration Protocol):</strong> บริการแจกค่าเครือข่าย (IP, Subnet Mask, Gateway, DNS) ให้เครื่องลูกข่ายโดยอัตโนมัติ ช่วยลดความผิดพลาดและป้องกัน IP ชนกัน</li>
  <li><strong>DNS (Domain Name System):</strong> ระบบแปลงชื่อโดเมนที่มนุษย์จำง่าย (เช่น <code>www.mtp.go.th</code>) ให้เป็นหมายเลข IP Address ที่เครื่องคอมพิวเตอร์ใช้ติดต่อกัน</li>
</ul>
<p><strong>2. ลำดับการทำงานร่วมกันเมื่อเจ้าหน้าที่เปิดเว็บไซต์:</strong> เมื่อเปิดเครื่อง <strong>DHCP</strong> จะแจกค่า IPv4, Subnet Mask, Gateway และ DNS ให้อัตโนมัติ จากนั้นเมื่อพิมพ์ URL เว็บไซต์ เครื่องจะส่งคำขอไปถาม <strong>DNS</strong> เพื่อแปลงชื่อเป็น IP ปลายทาง แล้วใช้ <strong>Subnet Mask</strong> ตรวจสอบพบว่าปลายทางอยู่นอกวง LAN จึงส่งแพ็กเก็ตผ่าน <strong>Default Gateway</strong> ออกสู่อินเทอร์เน็ตเพื่อดึงหน้าเว็บกลับมาแสดงผล</p>`,
    modelAnswerPlain: `1. IPv4: หมายเลขระบุตัวตน 32 บิต / Subnet Mask: แยก Network ID กับ Host ID / Gateway: IP ของ Router ทางออกนอกเครือข่าย / DHCP: แจก IP อัตโนมัติ / DNS: แปลงชื่อโดเมนเป็น IP\n2. การทำงานร่วมกัน: DHCP แจกค่าเครือข่าย -> พิมพ์เว็บ -> DNS แปลงชื่อเป็น IP -> Subnet Mask เช็คว่าอยู่นอกวง -> ส่งออกทาง Default Gateway`,
    proTip: 'จุดเชื่อมโยง 5 คำนี้มักออกทั้งอัตนัยและสอบสัมภาษณ์ การเล่าเป็น "Flow ตั้งแต่เปิดเครื่องจนเว็บขึ้นหน้าจอ" จะช่วยให้กรรมการเห็นความเข้าใจเชิงปฏิบัติจริง'
  },

  {
    id: 9,
    part: 'ส่วนที่ 1',
    category: 'network',
    type: 'กรณีศึกษา',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'เจ้าหน้าที่แจ้งว่า "เปิดเว็บไซต์ระบบสารสนเทศเทศบาลไม่ได้" คุณจะใช้คำสั่งตรวจสอบเครือข่ายทั้ง 4 คำสั่ง ได้แก่ ipconfig, ping, tracert และ nslookup เพื่อไล่ตรวจสอบหาสาเหตุทีละขั้นตอนอย่างไร?',
    contextHtml: '',
    hint: 'เรียงลำดับการตรวจจากใกล้ตัวไปไกลตัว: (1) <code>ipconfig</code> ดูว่าได้ IP/Gateway/DNS ไหม (2) <code>ping</code> เช็ค Loopback → Gateway → IP ภายนอก (8.8.8.8) → ชื่อโดเมน (3) <code>nslookup</code> เช็ค DNS (4) <code>tracert</code> เช็คจุดที่ขาดกลางทาง',
    template: `ขั้นตอนการตรวจสอบด้วยคำสั่งเครือข่าย:\n1. ipconfig (/all): ...\n2. ping: ...\n3. nslookup: ...\n4. tracert: ...\n\nสรุปการวิเคราะห์สาเหตุ:\n- ...`,
    keywords: [
      { label: 'ipconfig (ตรวจ IP/Subnet/Gateway/DNS)', patterns: ['ipconfig'] },
      { label: 'ping (ทดสอบการเชื่อมต่อ / Packet Loss)', patterns: ['ping'] },
      { label: 'nslookup (ทดสอบการแปลงชื่อ DNS)', patterns: ['nslookup'] },
      { label: 'tracert (ตรวจสอบเส้นทางแต่ละ Hop)', patterns: ['tracert', 'traceroute'] },
      { label: 'แยกปัญหา (LAN vs DNS vs ปลายทาง)', patterns: ['gateway', 'dns', '169.254', '8.8.8.8', 'hop', 'ปลายทาง'] }
    ],
    rubric: [
      { id: 'r1', text: 'ใช้ ipconfig /all ตรวจสอบว่าเครื่องได้รับ IP (ไม่เป็น APIPA 169.254.x.x), Subnet Mask, Gateway และ DNS ถูกต้องหรือไม่', points: 2.5, autoPatterns: ['ipconfig'] },
      { id: 'r2', text: 'ใช้ ping ทดสอบเป็นลำดับ (เช่น ping Gateway → ping IP ภายนอกอย่าง 8.8.8.8 → ping ชื่อโดเมน) เพื่อแยกจุดเสีย', points: 2.5, autoPatterns: ['ping'] },
      { id: 'r3', text: 'ใช้ nslookup ตรวจสอบว่า DNS Server แปลงชื่อโดเมนเป็น IP ได้หรือไม่ (กรณี ping IP ได้แต่เปิดเว็บด้วยชื่อไม่ได้)', points: 2.5, autoPatterns: ['nslookup'] },
      { id: 'r4', text: 'ใช้ tracert ไล่ดูเส้นทาง (Hop) ว่าแพ็กเก็ตขาดหายหรือค้างที่อุปกรณ์ตัวใดระหว่างทางไปยังเซิร์ฟเวอร์', points: 2.5, autoPatterns: ['tracert'] }
    ],
    modelAnswerHtml: `<p>แนวทางการไล่ตรวจสอบปัญหาเครือข่ายจากใกล้ตัวไปไกลตัวอย่างเป็นระบบด้วย Command Prompt:</p>
<ol>
  <li><strong><code>ipconfig /all</code> — ตรวจสอบค่าเครือข่ายของเครื่องตัวเอง:</strong> ดูว่าเครื่องได้รับ IP Address, Subnet Mask, Default Gateway และ DNS Server จาก DHCP ถูกต้องหรือไม่ หากขึ้นเป็น <code>169.254.x.x</code> (APIPA) แสดงว่าไม่สามารถรับ IP จาก DHCP ได้ (อาจเป็นที่สาย LAN, Switch หรือ DHCP Server)</li>
  <li><strong><code>ping</code> — ทดสอบการเชื่อมต่อทีละจุด (ใช้โปรโตคอล ICMP):</strong>
    <ul>
      <li><code>ping 127.0.0.1</code> ตรวจการ์ดแลน/TCP-IP ของเครื่องตัวเอง</li>
      <li><code>ping [IP Gateway]</code> ตรวจการเชื่อมต่อไปยัง Router ภายในสำนักงาน</li>
      <li><code>ping 8.8.8.8</code> ตรวจการออกอินเทอร์เน็ตภายนอก หาก ping IP ผ่านแต่เปิดชื่อเว็บไม่ได้ แสดงว่าปัญหาอยู่ที่ DNS</li>
    </ul>
  </li>
  <li><strong><code>nslookup [ชื่อโดเมน]</code> — ตรวจสอบระบบ DNS:</strong> ใช้ทดสอบว่า DNS Server สามารถแปลงชื่อเว็บไซต์เป็นหมายเลข IP ได้ถูกต้องหรือไม่ หากไม่ตอบกลับให้ลองเปลี่ยนไปใช้ DNS สำรอง (เช่น 8.8.8.8 หรือ 1.1.1.1)</li>
  <li><strong><code>tracert [ชื่อโดเมน หรือ IP]</code> — แกะรอยเส้นทางการส่งข้อมูล (Hops):</strong> แสดงลำดับ Router ทุกตัวตั้งแต่เครื่องเราจนถึงเซิร์ฟเวอร์ปลายทาง ทำให้ระบุได้ว่าสัญญาณขาดหายหรือช้าที่เครือข่ายภายในเทศบาล ผู้ให้บริการอินเทอร์เน็ต (ISP) หรือที่เซิร์ฟเวอร์ปลายทาง</li>
</ol>`,
    modelAnswerPlain: `1. ipconfig /all: เช็ค IP, Subnet, Gateway, DNS (ระวัง 169.254.x.x)\n2. ping: เช็คตามลำดับ 127.0.0.1 -> Gateway -> 8.8.8.8 -> ชื่อโดเมน\n3. nslookup: ตรวจว่า DNS แปลงชื่อโดเมนเป็น IP ได้หรือไม่\n4. tracert: ไล่เส้นทางแต่ละ Hop เพื่อระบุจุดที่สัญญาณขาดหาย`,
    proTip: 'เทคนิคที่กรรมการประทับใจคือการอธิบาย "การแยกปัญหา": เช่น ถ้ายิง ping 8.8.8.8 เจอ แต่เปิดเว็บไม่ได้ = DNS มีปัญหา / ถ้ายิง Gateway ไม่เจอ = ปัญหาในวง LAN หรือสาย/Wi-Fi'
  },

  {
    id: 10,
    part: 'ส่วนที่ 1',
    category: 'network',
    type: 'กรณีศึกษา',
    difficulty: 'พื้นฐาน',
    isCodeDefault: false,
    points: 10,
    title: 'หากได้รับแจ้งปัญหาจากเจ้าหน้าที่ในสำนักงาน 3 กรณีต่อไปนี้ คุณจะมีขั้นตอนการวิเคราะห์และแก้ไขปัญหาเบื้องต้นอย่างไร? (1) คอมพิวเตอร์เปิดไม่ติด (2) เครื่องค้าง/ทำงานช้าผิดปกติ (3) อินเทอร์เน็ตใช้งานไม่ได้',
    contextHtml: '',
    hint: 'ยึดหลักตรวจสอบจากจุดที่ง่ายที่สุดไปยากที่สุด (ปลั๊กไฟ/สาย → ฮาร์ดแวร์ → ซอฟต์แวร์/เครือข่าย) แบ่งคำตอบเป็น 3 ข้อชัดเจน',
    template: `1. กรณีคอมพิวเตอร์เปิดไม่ติด:\n- ...\n\n2. กรณีเครื่องค้าง / ทำงานช้าผิดปกติ:\n- ...\n\n3. กรณีอินเทอร์เน็ตใช้งานไม่ได้:\n- ...`,
    keywords: [
      { label: 'ตรวจปลั๊ก/UPS/PSU/RAM', patterns: ['ปลั๊ก', 'ups', 'psu', 'power supply', 'ram', 'ไฟเข้า'] },
      { label: 'Task Manager (CPU/RAM/Disk)', patterns: ['task manager', 'cpu', 'disk', 'ปิดโปรแกรม', 'พื้นที่'] },
      { label: 'สแกนไวรัส/Startup/Restart', patterns: ['ไวรัส', 'malware', 'startup', 'restart', 'รีสตาร์ท'] },
      { label: 'เช็คสาย LAN/Wi-Fi/Router/เครื่องอื่น', patterns: ['สาย lan', 'wi-fi', 'wifi', 'router', 'เครื่องอื่น', 'ipconfig'] }
    ],
    rubric: [
      { id: 'r1', text: 'กรณีเปิดไม่ติด: เช็คแหล่งจ่ายไฟ (ปลั๊ก/UPS/สวิตช์หลังเคส) → แยกอาการไฟไม่เข้าเลย (PSU/เมนบอร์ด) กับไฟเข้าแต่จอมืด (สายจอ/RAM หลวม/เสียง Beep)', points: 3.5, autoPatterns: ['ปลั๊ก', 'ups', 'ram', 'จอ'] },
      { id: 'r2', text: 'กรณีเครื่องค้าง/ช้า: ใช้ Task Manager ตรวจการใช้ CPU/RAM/Disk (End Task โปรแกรมค้าง), ตรวจพื้นที่ฮาร์ดดิสก์/Startup, สแกนไวรัส/มัลแวร์ และอัปเดต/รีสตาร์ท', points: 3.5, autoPatterns: ['task manager', 'cpu', 'ไวรัส'] },
      { id: 'r3', text: 'กรณีเน็ตใช้ไม่ได้: ตรวจขอบเขตปัญหา (เป็นเครื่องเดียวหรือทั้งกอง), เช็คสาย LAN/ไฟสถานะพอร์ต/Wi-Fi, รีสตาร์ท Router/Switch และใช้ ipconfig/ping ตรวจสอบ', points: 3, autoPatterns: ['เครื่องอื่น', 'สาย', 'router', 'ping'] }
    ],
    modelAnswerHtml: `<ol>
  <li><strong>กรณีคอมพิวเตอร์เปิดไม่ติด:</strong>
    <ul>
      <li><strong>ตรวจแหล่งจ่ายไฟก่อน:</strong> เช็คปลั๊กไฟ, เครื่องสำรองไฟ (UPS), สายไฟ AC และสวิตช์ด้านหลัง Power Supply (PSU)</li>
      <li><strong>กรณีไฟไม่เข้าเลย (พัดลมไม่หมุน):</strong> ทดสอบเปลี่ยนสายไฟ/ปลั๊ก หรือสงสัยว่า PSU หรือเมนบอร์ดชำรุด</li>
      <li><strong>กรณีไฟเข้า พัดลมหมุน แต่หน้าจอมืด:</strong> ตรวจสายจอภาพ (HDMI/VGA) และทดสอบถอด RAM ออกมาทำความสะอาดหน้าสัมผัสแล้วเสียบใหม่ รวมถึงฟังเสียงสัญญาณเตือน (Beep Code)</li>
    </ul>
  </li>
  <li><strong>กรณีระบบค้างหรือทำงานช้าผิดปกติ:</strong>
    <ul>
      <li>กด <code>Ctrl + Shift + Esc</code> เปิด <strong>Task Manager</strong> ตรวจสอบว่าโปรแกรมใดใช้ CPU, RAM หรือ Disk 100% แล้วสั่ง End Task เฉพาะโปรแกรมที่ค้าง</li>
      <li>ตรวจสอบพื้นที่ว่างในไดรฟ์ C: (ควรเหลืออย่างน้อย 15–20%), ปิดโปรแกรมที่ไม่จำเป็นตอนเปิดเครื่อง (Startup Apps)</li>
      <li>สแกนไวรัส/มัลแวร์ ตรวจดูความร้อนเครื่อง (ฝุ่นอุดตันพัดลม) และพิจารณาอัปเกรดจาก HDD เป็น SSD หากอุปกรณ์เก่า</li>
    </ul>
  </li>
  <li><strong>กรณีอินเทอร์เน็ตใช้งานไม่ได้:</strong>
    <ul>
      <li><strong>จำกัดขอบเขตปัญหา:</strong> ถามเครื่องข้างเคียงว่าเป็นเฉพาะเครื่องนี้หรือเป็นทั้งสำนักงาน</li>
      <li><strong>เป็นเฉพาะเครื่องเดียว:</strong> ตรวจสาย LAN/ไฟที่พอร์ตแลน หรือการเชื่อมต่อ Wi-Fi, ตรวจตั้งค่า IP/Proxy และใช้คำสั่ง <code>ipconfig</code> / <code>ping</code> ตรวจสอบ</li>
      <li><strong>เป็นทั้งสำนักงาน:</strong> ตรวจสถานะไฟของ Switch/Router/Modem ลองรีสตาร์ทอุปกรณ์เครือข่ายหลัก และประสานผู้ให้บริการอินเทอร์เน็ต (ISP) หากสัญญาณภายนอกล่ม</li>
    </ul>
  </li>
</ol>`,
    modelAnswerPlain: `1. เปิดไม่ติด: เช็คปลั๊ก/UPS/สวิตช์ PSU -> แยกไฟไม่เข้า(PSU/บอร์ด) กับไฟเข้าจอมืด(สายจอ/ทำความสะอาด RAM/ฟัง Beep)\n2. ค้าง/ช้า: เปิด Task Manager ดู CPU/RAM/Disk -> End Task, เช็คพื้นที่ไดรฟ์ C:, ปิด Startup, สแกนไวรัส, ตรวจความร้อน/SSD\n3. เน็ตไม่ได้: เช็คว่าเป็นเครื่องเดียวหรือทั้งกอง -> ตรวจสาย LAN/Wi-Fi, ipconfig/ping -> ถ้าเป็นทั้งกองเช็ค Switch/Router และแจ้ง ISP`,
    proTip: 'การตอบปัญหา Helpdesk ให้ได้คะแนนสูงคือต้องมีคำว่า "จำกัดขอบเขตปัญหา (Isolate the problem)" เช่น แยกเครื่องเดียวกับทั้งหน่วยงาน และแยก Hardware กับ Software'
  },

  // ===================== หมวด 3: ความมั่นคงปลอดภัยไซเบอร์ =====================
  {
    id: 11,
    part: 'ส่วนที่ 1',
    category: 'cyber',
    type: 'อัตนัยสั้น',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'หลักการ CIA Triad ในด้านความมั่นคงปลอดภัยสารสนเทศ ประกอบด้วยอะไรบ้าง? จงอธิบายแต่ละองค์ประกอบ พร้อมยกตัวอย่างมาตรการปฏิบัติในระบบฐานข้อมูลประชากรของเทศบาลนครมาบตาพุด',
    contextHtml: '',
    hint: 'ระบุทั้ง 3 คำภาษาอังกฤษและคำแปลไทยให้ถูกต้อง (Confidentiality, Integrity, Availability) พร้อมจับคู่มาตรการจริงในหน่วยงานอย่างน้อยองค์ประกอบละ 1-2 ตัวอย่าง',
    template: `หลักการ CIA Triad ประกอบด้วย 3 องค์ประกอบ ดังนี้:\n\n1. Confidentiality (ความลับ):\n- ความหมาย: ...\n- ตัวอย่างมาตรการในเทศบาล: ...\n\n2. Integrity (ความถูกต้องครบถ้วน):\n- ความหมาย: ...\n- ตัวอย่างมาตรการในเทศบาล: ...\n\n3. Availability (ความพร้อมใช้งาน):\n- ความหมาย: ...\n- ตัวอย่างมาตรการในเทศบาล: ...`,
    keywords: [
      { label: 'Confidentiality (ความลับ)', patterns: ['confidentiality', 'ความลับ'] },
      { label: 'Integrity (ความถูกต้องครบถ้วน)', patterns: ['integrity', 'ความถูกต้อง', 'ครบถ้วน'] },
      { label: 'Availability (ความพร้อมใช้งาน)', patterns: ['availability', 'ความพร้อมใช้งาน', 'พร้อมใช้'] },
      { label: 'มาตรการ C (สิทธิ์/เข้ารหัส/MFA)', patterns: ['สิทธิ์', 'เข้ารหัส', 'encryption', 'rbac', 'mfa', 'รหัสผ่าน'] },
      { label: 'มาตรการ I (Log/Checksum/Audit)', patterns: ['log', 'hash', 'checksum', 'ตรวจสอบย้อนหลัง', 'ดัดแปลง'] },
      { label: 'มาตรการ A (Backup/UPS/Redundancy)', patterns: ['backup', 'สำรอง', 'ups', 'failover', 'ป้องกัน ddos'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบาย Confidentiality (ความลับ: เข้าถึงได้เฉพาะผู้มีสิทธิ์) พร้อมมาตรการ เช่น กำหนดสิทธิ์เข้าถึง (RBAC), การเข้ารหัสข้อมูล, MFA', points: 3.5, autoPatterns: ['confidentiality', 'ความลับ'] },
      { id: 'r2', text: 'อธิบาย Integrity (ความถูกต้องสมบูรณ์: ไม่ถูกแก้ไขดัดแปลงโดยมิชอบ) พร้อมมาตรการ เช่น ระบบ Log บันทึกการแก้ไข, Validation, Checksum/Hash', points: 3.5, autoPatterns: ['integrity', 'ความถูกต้อง'] },
      { id: 'r3', text: 'อธิบาย Availability (ความพร้อมใช้งาน: ระบบและข้อมูลพร้อมใช้เมื่อต้องการ) พร้อมมาตรการ เช่น สำรองข้อมูล (Backup), UPS, ระบบสำรอง (Redundancy)', points: 3, autoPatterns: ['availability', 'พร้อมใช้'] }
    ],
    modelAnswerHtml: `<p>หลักการ <strong>CIA Triad</strong> เป็นหัวใจสำคัญของความมั่นคงปลอดภัยสารสนเทศ ประกอบด้วย 3 ด้าน ดังนี้:</p>
<ol>
  <li><strong>Confidentiality (การรักษาความลับ):</strong> ข้อมูลต้องถูกปกป้องให้เข้าถึงได้เฉพาะผู้ที่มีสิทธิ์เท่านั้น ป้องกันการรั่วไหลสู่ภายนอก
    <br><em>ตัวอย่างในเทศบาล:</em> กำหนดสิทธิ์การใช้งานตามหน้าที่ (Role-Based Access Control), ใช้การยืนยันตัวตนหลายปัจจัย (MFA) และเข้ารหัสข้อมูลส่วนบุคคลของประชาชน (Encryption)</li>
  <li><strong>Integrity (ความถูกต้องครบถ้วนสมบูรณ์):</strong> ข้อมูลต้องมีความแม่นยำ ครบถ้วน ไม่ถูกแก้ไข ดัดแปลง หรือทำลายโดยไม่ได้รับอนุญาต
    <br><em>ตัวอย่างในเทศบาล:</em> เก็บ Audit Log บันทึกว่าใครแก้ไขข้อมูลเวลาใด, ใช้ระบบตรวจสอบความถูกต้องของข้อมูลนำเข้า (Validation) และควบคุมเวอร์ชัน/ค่า Hash เพื่อยืนยันว่าไฟล์ไม่ถูกปลอมแปลง</li>
  <li><strong>Availability (ความพร้อมใช้งาน):</strong> ระบบและข้อมูลต้องพร้อมให้บริการแก่ผู้มีสิทธิ์ได้อย่างต่อเนื่องเมื่อต้องการใช้งาน
    <br><em>ตัวอย่างในเทศบาล:</em> การสำรองข้อมูลตามหลัก 3-2-1 Backup Rule, ติดตั้งเครื่องสำรองไฟ (UPS) ในห้องเซิร์ฟเวอร์, ทำระบบสำรอง (Failover/Redundancy) และป้องกันการโจมตีแบบ DDoS</li>
</ol>`,
    modelAnswerPlain: `1. Confidentiality (ความลับ): เข้าถึงได้เฉพาะผู้มีสิทธิ์ (ตัวอย่าง: RBAC, เข้ารหัส, MFA)\n2. Integrity (ความถูกต้องสมบูรณ์): ข้อมูลไม่ถูกแก้ไขดัดแปลงโดยมิชอบ (ตัวอย่าง: Audit Log, Validation, Hash)\n3. Availability (ความพร้อมใช้งาน): ระบบพร้อมใช้งานเมื่อต้องการ (ตัวอย่าง: 3-2-1 Backup, UPS, Redundancy)`,
    proTip: 'ข้อสอบ CIA Triad ออกเกือบทุกสนามสอบ! อย่าเขียนแค่ความหมายสั้นๆ ให้เพิ่ม "ตัวอย่างการประยุกต์กับฐานข้อมูลเทศบาล" เสมอ จะได้คะแนนเต็มเหนือคู่แข่ง'
  },

  {
    id: 12,
    part: 'ส่วนที่ 1',
    category: 'cyber',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายลักษณะของภัยคุกคามไซเบอร์ทั้ง 5 รูปแบบต่อไปนี้ ได้แก่ Phishing, Ransomware, Malware, SQL Injection และ DDoS พร้อมเสนอแนวทางป้องกันสำหรับหน่วยงานท้องถิ่น',
    contextHtml: '',
    hint: 'อธิบายกลไกของแต่ละภัยให้ครบ 5 ตัว และจับคู่การป้องกันให้ตรงจุด (เช่น Phishing → อบรม/ตรวจลิงก์/MFA, Ransomware → Backup แบบ Offline/Patch, SQL Injection → Prepared Statements, DDoS → Firewall/WAF/CDN)',
    template: `1. Phishing: ...\n   การป้องกัน: ...\n2. Ransomware: ...\n   การป้องกัน: ...\n3. Malware: ...\n   การป้องกัน: ...\n4. SQL Injection: ...\n   การป้องกัน: ...\n5. DDoS: ...\n   การป้องกัน: ...`,
    keywords: [
      { label: 'Phishing (หลอกขโมยข้อมูล/อีเมลปลอม)', patterns: ['phishing', 'หลอก', 'ลิงก์ปลอม'] },
      { label: 'Ransomware (เข้ารหัสไฟล์เรียกค่าไถ่)', patterns: ['ransomware', 'เรียกค่าไถ่', 'เข้ารหัสไฟล์'] },
      { label: 'Malware (ซอฟต์แวร์มุ่งร้าย)', patterns: ['malware', 'มัลแวร์', 'ไวรัส', 'trojan'] },
      { label: 'SQL Injection (แทรกคำสั่ง SQL)', patterns: ['sql injection', 'แทรกคำสั่ง', 'prepared statement', 'parameterized'] },
      { label: 'DDoS (ยิงทราฟฟิกให้ระบบล่ม)', patterns: ['ddos', 'ล่ม', 'ทราฟฟิก', 'ปฏิเสธการให้บริการ'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบาย Phishing (หลอกลวงผ่านอีเมล/SMS/เว็บปลอมเพื่อขโมยรหัสผ่าน) + การป้องกัน (สร้างความตระหนักรู้ ตรวจโดเมน ใช้ MFA)', points: 2, autoPatterns: ['phishing'] },
      { id: 'r2', text: 'อธิบาย Ransomware (มัลแวร์เข้ารหัสไฟล์เพื่อเรียกค่าไถ่) + การป้องกัน (สำรองข้อมูลแบบ Offline/3-2-1, อัปเดต Patch)', points: 2, autoPatterns: ['ransomware', 'ค่าไถ่'] },
      { id: 'r3', text: 'อธิบาย Malware (ซอฟต์แวร์ประสงค์ร้าย เช่น ไวรัส เวิร์ม โทรจัน สปายแวร์) + การป้องกัน (Antivirus/EDR, ไม่ลงโปรแกรมเถื่อน)', points: 2, autoPatterns: ['malware', 'มัลแวร์'] },
      { id: 'r4', text: 'อธิบาย SQL Injection (แทรกคำสั่ง SQL ผ่านช่องกรอกข้อมูลเพื่อดึง/แก้ไขฐานข้อมูล) + การป้องกัน (Prepared Statements / Input Validation)', points: 2, autoPatterns: ['sql injection'] },
      { id: 'r5', text: 'อธิบาย DDoS (ส่งคำขอจำนวนมหาศาลจากหลายแหล่งจนระบบล่ม) + การป้องกัน (Firewall/WAF, Rate Limiting, บริการ Anti-DDoS/CDN)', points: 2, autoPatterns: ['ddos'] }
    ],
    modelAnswerHtml: `<ol>
  <li><strong>Phishing (ฟิชชิง):</strong> การหลอกลวงโดยปลอมเป็นหน่วยงานที่น่าเชื่อถือผ่านอีเมล SMS หรือเว็บไซต์ปลอม เพื่อหลอกให้เจ้าหน้าที่กรอกรหัสผ่านหรือคลิกลิงก์อันตราย
    <br><em>การป้องกัน:</em> อบรมสร้างความตระหนักรู้ (Security Awareness), ตรวจสอบชื่อโดเมนผู้ส่งทุกครั้ง และเปิดใช้ MFA</li>
  <li><strong>Ransomware (แรนซัมแวร์):</strong> มัลแวร์ที่เข้าไปเข้ารหัสไฟล์ข้อมูลในเครื่องหรือเซิร์ฟเวอร์จนเปิดใช้งานไม่ได้ แล้วข่มขู่เรียกค่าไถ่เพื่อแลกกุญแจถอดรหัส
    <br><em>การป้องกัน:</em> สำรองข้อมูลแบบ 3-2-1 โดยมีชุดสำรองแบบ Offline (Air-gapped), อัปเดต Patch ระบบสม่ำเสมอ และจำกัดสิทธิ์การใช้งาน (Least Privilege)</li>
  <li><strong>Malware (มัลแวร์):</strong> ซอฟต์แวร์ประสงค์ร้ายทุกประเภท (เช่น Virus, Worm, Trojan, Spyware) ที่ออกแบบมาเพื่อทำลาย ขโมย หรือแอบควบคุมระบบ
    <br><em>การป้องกัน:</em> ติดตั้งซอฟต์แวร์ป้องกันไวรัส/EDR ที่อัปเดตตลอดเวลา ห้ามติดตั้งโปรแกรมละเมิดลิขสิทธิ์ และสแกนแฟลชไดรฟ์ก่อนใช้งาน</li>
  <li><strong>SQL Injection (SQLi):</strong> การโจมตีเว็บแอปพลิเคชันโดยแทรกคำสั่ง SQL แปลกปลอมผ่านช่องกรอกข้อมูล (Input Form/URL) เพื่อลักลอบเข้าถึง แก้ไข หรือลบฐานข้อมูล
    <br><em>การป้องกัน:</em> ใช้ <strong>Parameterized Queries / Prepared Statements</strong>, ตรวจสอบและกรองข้อมูลนำเข้า (Input Validation) และติดตั้ง WAF</li>
  <li><strong>DDoS (Distributed Denial of Service):</strong> การระดมส่งทราฟฟิกหรือคำขอจำนวนมหาศาลจากเครื่องหลายแห่งพร้อมกันเข้าสู่เซิร์ฟเวอร์ จนระบบล่มและประชาชนไม่สามารถเข้าใช้งานบริการได้
    <br><em>การป้องกัน:</em> ใช้ Firewall/WAF, ตั้งค่า Rate Limiting และใช้บริการป้องกัน DDoS / CDN จากผู้ให้บริการเครือข่าย</li>
</ol>`,
    modelAnswerPlain: `1. Phishing: หลอกขโมยข้อมูลผ่านอีเมล/เว็บปลอม -> ป้องกันด้วยการอบรม ตรวจลิงก์ MFA\n2. Ransomware: เข้ารหัสไฟล์เรียกค่าไถ่ -> ป้องกันด้วย 3-2-1 Backup (มีชุด Offline) และอัปเดต Patch\n3. Malware: ซอฟต์แวร์มุ่งร้าย -> ป้องกันด้วย Antivirus/EDR งดโปรแกรมเถื่อน\n4. SQL Injection: แทรกคำสั่ง SQL ผ่านช่องกรอกข้อมูล -> ป้องกันด้วย Prepared Statements และ Input Validation\n5. DDoS: ยิงทราฟฟิกมหาศาลให้ระบบล่ม -> ป้องกันด้วย Firewall/WAF, Rate Limiting, Anti-DDoS`,
    proTip: 'คำศัพท์เฉพาะที่ช่วยเรียกคะแนนได้มากคือ "Prepared Statements" (สำหรับกัน SQL Injection) และ "Offline/Immutable Backup" (สำหรับรับมือ Ransomware)'
  },

  {
    id: 13,
    part: 'ส่วนที่ 1',
    category: 'cyber',
    type: 'อัตนัยสั้น',
    difficulty: 'พื้นฐาน',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายหลักการสำรองข้อมูลแบบ 3-2-1 Backup Rule, แนวทางการตั้งรหัสผ่านที่ปลอดภัย และความสำคัญของการยืนยันตัวตนหลายปัจจัย (MFA) ในการดูแลระบบสารสนเทศเทศบาล',
    contextHtml: '',
    hint: 'แยก 3-2-1 ให้ชัด (3 ชุดข้อมูล, 2 สื่อจัดเก็บต่างชนิด, 1 ชุดอยู่นอกสถานที่/Offline) ตามด้วยหลักตั้งรหัสผ่านที่แข็งแรง และอธิบาย 3 ปัจจัยของ MFA (สิ่งที่รู้, สิ่งที่มี, สิ่งที่เป็น)',
    template: `1. หลักการ 3-2-1 Backup Rule:\n- 3 คือ ...\n- 2 คือ ...\n- 1 คือ ...\n\n2. แนวทางการตั้งรหัสผ่านที่ปลอดภัย:\n- ...\n\n3. การยืนยันตัวตนหลายปัจจัย (MFA):\n- ...`,
    keywords: [
      { label: '3 ชุดข้อมูล (ต้นฉบับ 1 + สำรอง 2)', patterns: ['3 ชุด', '3 สำเนา', '3 copy', 'ต้นฉบับ'] },
      { label: '2 สื่อจัดเก็บที่ต่างกัน', patterns: ['2 สื่อ', '2 ประเภท', 'สื่อต่าง', 'nas', 'external', 'cloud'] },
      { label: '1 ชุดนอกสถานที่ (Off-site)', patterns: ['นอกสถานที่', 'off-site', 'offsite', '1 ชุด'] },
      { label: 'รหัสผ่านปลอดภัย (ยาว/ผสมอักขระ/ไม่ซ้ำ)', patterns: ['12', 'ตัวอักษร', 'สัญลักษณ์', 'ไม่ซ้ำ', 'passphrase'] },
      { label: 'MFA (Multi-Factor Authentication)', patterns: ['mfa', 'otp', 'authenticator', 'หลายปัจจัย', 'biometric'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบาย 3-2-1 Backup Rule ครบทั้ง 3 ตัวเลข (3 ชุดข้อมูล, 2 สื่อต่างชนิดกัน, 1 ชุดเก็บนอกสถานที่ Off-site/Cloud)', points: 4, autoPatterns: ['3', '2', 'นอกสถานที่'] },
      { id: 'r2', text: 'อธิบายหลักการตั้งรหัสผ่านที่ปลอดภัย (ความยาว ≥ 12 ตัวอักษร, ผสมตัวพิมพ์ใหญ่-เล็ก ตัวเลข สัญลักษณ์, ไม่ใช้ข้อมูลส่วนตัวหรือรหัสซ้ำหลายระบบ)', points: 3, autoPatterns: ['รหัสผ่าน', 'อักษร', 'ตัวเลข'] },
      { id: 'r3', text: 'อธิบาย MFA (ใช้ปัจจัยยืนยันตัวตนอย่างน้อย 2 ใน 3 ประเภท: สิ่งที่รู้ เช่น รหัสผ่าน, สิ่งที่มี เช่น OTP/App, สิ่งที่เป็น เช่น ลายนิ้วมือ) และความสำคัญในการลดความเสี่ยงหากรหัสผ่านรั่ว', points: 3, autoPatterns: ['mfa', 'otp', 'ปัจจัย'] }
    ],
    modelAnswerHtml: `<p><strong>1. หลักการสำรองข้อมูล 3-2-1 Backup Rule:</strong></p>
<ul>
  <li><strong>3 (Copies):</strong> มีข้อมูลอย่างน้อย <strong>3 ชุด</strong> (ข้อมูลต้นฉบับที่ใช้งานจริง 1 ชุด + ข้อมูลสำรอง 2 ชุด)</li>
  <li><strong>2 (Media Types):</strong> จัดเก็บบนสื่อจัดเก็บที่แตกต่างกันอย่างน้อย <strong>2 ประเภท</strong> เพื่อลดความเสี่ยงจากการชำรุดพร้อมกัน เช่น เก็บใน NAS/Server 1 ชุด และ External Hard Disk หรือ Cloud 1 ชุด</li>
  <li><strong>1 (Off-site):</strong> เก็บข้อมูลสำรองอย่างน้อย <strong>1 ชุดไว้นอกสถานที่ (Off-site)</strong> เช่น Cloud Storage หรือศูนย์สำรองข้อมูลอื่น เพื่อป้องกันความเสียหายจากอัคคีภัย น้ำท่วม หรือ Ransomware ที่โจมตีเครือข่ายสำนักงาน (และควรทดสอบกู้คืนข้อมูลสม่ำเสมอ)</li>
</ul>
<p><strong>2. แนวทางการตั้งรหัสผ่านที่ปลอดภัย:</strong></p>
<ul>
  <li>มีความยาวอย่างน้อย 12 ตัวอักษรขึ้นไป (หรือใช้ Passphrase ที่ยาวแต่จำง่าย)</li>
  <li>ประกอบด้วยตัวอักษรพิมพ์ใหญ่ พิมพ์เล็ก ตัวเลข และอักขระพิเศษผสมกัน</li>
  <li>หลีกเลี่ยงคำที่เดาง่าย เช่น วันเกิด ชื่อหน่วยงาน หรือ <code>123456</code> และไม่ใช้รหัสผ่านเดียวกันซ้ำในหลายระบบ</li>
</ul>
<p><strong>3. การยืนยันตัวตนหลายปัจจัย (MFA — Multi-Factor Authentication):</strong></p>
<p>คือการยืนยันตัวตนโดยใช้ปัจจัยอย่างน้อย 2 อย่างจาก 3 ประเภท ได้แก่ (1) <strong>สิ่งที่รู้</strong> เช่น รหัสผ่าน (2) <strong>สิ่งที่มี</strong> เช่น รหัส OTP ผ่านแอป Authenticator หรือ Token และ (3) <strong>สิ่งที่เป็น</strong> เช่น ลายนิ้วมือหรือใบหน้า ช่วยป้องกันไม่ให้ผู้ไม่หวังดีเข้าสู่ระบบฐานข้อมูลเทศบาลได้ แม้รหัสผ่านจะรั่วไหลจากการถูก Phishing</p>`,
    modelAnswerPlain: `1. 3-2-1 Backup Rule: มีข้อมูล 3 ชุด (ต้นฉบับ 1 + สำรอง 2), เก็บบนสื่อต่างกัน 2 ประเภท, เก็บนอกสถานที่ (Off-site) อย่างน้อย 1 ชุด\n2. รหัสผ่านปลอดภัย: ยาวอย่างน้อย 12 ตัว ผสมพิมพ์ใหญ่-เล็ก-เลข-สัญลักษณ์ ไม่ใช้ข้อมูลส่วนตัว ไม่ใช้ซ้ำ\n3. MFA: ยืนยันตัวตนตั้งแต่ 2 ปัจจัยขึ้นไป (สิ่งที่รู้ + สิ่งที่มี เช่น OTP/Authenticator + สิ่งที่เป็น เช่น ลายนิ้วมือ) ป้องกันการเข้าถึงแม้มือดีได้รหัสผ่านไป`,
    proTip: 'หากเติมประโยคสั้นๆ ว่า "และต้องทดสอบการกู้คืนข้อมูล (Restore Test) อย่างสม่ำเสมอ" ต่อท้าย 3-2-1 Rule จะแสดงถึงประสบการณ์ทำงานจริงทันที'
  },

  // ===================== หมวด 4: การพัฒนาระบบ เว็บ และ API =====================
  {
    id: 14,
    part: 'ส่วนที่ 1',
    category: 'dev-api',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ปานกลาง',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายขั้นตอนของวงจรการพัฒนาระบบ (SDLC — System Development Life Cycle) พร้อมยกตัวอย่างการประยุกต์ใช้หากกองยุทธศาสตร์และงบประมาณต้องการพัฒนาระบบจัดเก็บสถิติและรับเรื่องร้องเรียนออนไลน์',
    contextHtml: '',
    hint: 'ระบุครบ 6–7 ขั้นตอนตามลำดับ: Planning (วางแผน) → Analysis (วิเคราะห์ความต้องการ) → Design (ออกแบบระบบ/DB/UI) → Development (พัฒนา) → Testing (ทดสอบ) → Deployment (ติดตั้งใช้งาน) → Maintenance (บำรุงรักษา)',
    template: `ขั้นตอน SDLC ประยุกต์กับระบบจัดเก็บสถิติและรับเรื่องร้องเรียน:\n1. Planning (วางแผน): ...\n2. Analysis (วิเคราะห์ความต้องการ): ...\n3. Design (ออกแบบระบบ): ...\n4. Development (พัฒนา): ...\n5. Testing (ทดสอบ): ...\n6. Deployment (ติดตั้งและใช้งานจริง): ...\n7. Maintenance (บำรุงรักษา): ...`,
    keywords: [
      { label: 'Planning (วางแผน/ขอบเขต)', patterns: ['planning', 'วางแผน', 'ขอบเขต'] },
      { label: 'Analysis (วิเคราะห์ความต้องการ/Requirement)', patterns: ['analysis', 'วิเคราะห์', 'requirement', 'ความต้องการ'] },
      { label: 'Design (ออกแบบ DB/UI/UX)', patterns: ['design', 'ออกแบบ'] },
      { label: 'Development / Implementation (เขียนโปรแกรม)', patterns: ['development', 'พัฒนา', 'coding', 'เขียนโปรแกรม'] },
      { label: 'Testing (ทดสอบระบบ/UAT)', patterns: ['testing', 'ทดสอบ', 'uat'] },
      { label: 'Deployment (ติดตั้ง/อบรมใช้งานจริง)', patterns: ['deployment', 'ติดตั้ง', 'ใช้งานจริง'] },
      { label: 'Maintenance (บำรุงรักษา/ปรับปรุง)', patterns: ['maintenance', 'บำรุงรักษา', 'ดูแล'] }
    ],
    rubric: [
      { id: 'r1', text: 'ระบุขั้นตอน SDLC ครบถ้วนและเรียงลำดับถูกต้อง (Planning, Analysis, Design, Development, Testing, Deployment, Maintenance)', points: 4, autoPatterns: ['planning', 'analysis', 'design', 'testing', 'maintenance'] },
      { id: 'r2', text: 'อธิบายบทบาทของแต่ละขั้นตอนชัดเจน (โดยเฉพาะการเก็บ Requirement, ออกแบบฐานข้อมูล/UI, ทดสอบ UAT)', points: 4, autoPatterns: ['วิเคราะห์', 'ออกแบบ', 'ทดสอบ'] },
      { id: 'r3', text: 'เชื่อมโยงตัวอย่างเข้ากับระบบจัดเก็บสถิติ/เรื่องร้องเรียนของกองยุทธศาสตร์ฯ เทศบาลได้เป็นรูปธรรม', points: 2, autoPatterns: ['สถิติ', 'ร้องเรียน', 'เทศบาล', 'เจ้าหน้าที่'] }
    ],
    modelAnswerHtml: `<p>วงจรการพัฒนาระบบ (<strong>SDLC</strong>) เมื่อนำมาประยุกต์กับการพัฒนาระบบจัดเก็บสถิติและรับเรื่องร้องเรียนออนไลน์ของเทศบาล มี 7 ขั้นตอนหลัก ดังนี้:</p>
<ol>
  <li><strong>Planning (การวางแผน):</strong> กำหนดวัตถุประสงค์ ขอบเขตระบบ งบประมาณ ระยะเวลา และศึกษาความเป็นไปได้ร่วมกับผู้บริหารกองยุทธศาสตร์ฯ</li>
  <li><strong>Requirement Analysis (การวิเคราะห์ความต้องการ):</strong> เก็บข้อมูลจากผู้ใช้งานจริง (เจ้าหน้าที่แต่ละกองและประชาชน) ว่าต้องเก็บสถิติตัวใดบ้าง เช่น หมวดหมู่เรื่องร้องเรียน ตำบล สถานะงาน และรูปแบบรายงานที่ผู้บริหารต้องการ</li>
  <li><strong>System Design (การออกแบบระบบ):</strong> ออกแบบโครงสร้างฐานข้อมูล (ER Diagram, Normalization), ออกแบบหน้าจอ UI/UX ให้ใช้งานง่าย และกำหนดสิทธิ์ความปลอดภัย/PDPA</li>
  <li><strong>Development (การพัฒนา):</strong> เขียนโปรแกรมส่วนหน้าเว็บ (Frontend), ระบบหลังบ้าน (Backend/API) และสร้างฐานข้อมูลตามแบบที่กำหนด</li>
  <li><strong>Testing (การทดสอบระบบ):</strong> ทดสอบการทำงานของฟังก์ชัน ความถูกต้องของสถิติ ความปลอดภัย (เช่น กัน SQL Injection) และให้เจ้าหน้าที่ทดสอบใช้งานจริง (UAT — User Acceptance Testing)</li>
  <li><strong>Deployment (การติดตั้งและเปิดใช้งานจริง):</strong> นำระบบขึ้นเซิร์ฟเวอร์จริง ย้ายข้อมูลเดิม (Data Migration) จัดทำคู่มือ และอบรมเจ้าหน้าที่ผู้ใช้งาน</li>
  <li><strong>Maintenance (การบำรุงรักษาและพัฒนาต่อยอด):</strong> ดูแลเซิร์ฟเวอร์ สำรองข้อมูล แก้ไขข้อผิดพลาดที่พบ และปรับปรุงรายงานให้สอดคล้องกับตัวชี้วัดใหม่ในแต่ละปีงบประมาณ</li>
</ol>`,
    modelAnswerPlain: `SDLC 7 ขั้นตอน:\n1. Planning: วางแผนขอบเขต งบประมาณ\n2. Analysis: เก็บ Requirement จากเจ้าหน้าที่/ประชาชน\n3. Design: ออกแบบฐานข้อมูล UI/UX และความปลอดภัย\n4. Development: พัฒนาโปรแกรมและ API\n5. Testing: ทดสอบระบบและความปลอดภัย รวมถึง UAT\n6. Deployment: ติดตั้งใช้งานจริงและอบรมผู้ใช้\n7. Maintenance: บำรุงรักษา สำรองข้อมูล และอัปเดตตาม KPI ใหม่`,
    proTip: 'ในบริบทงานราชการ คำว่า "UAT (User Acceptance Testing)" และ "จัดทำคู่มือ/อบรมเจ้าหน้าที่" ในขั้น Testing และ Deployment เป็นคำสำคัญที่กรรมการชอบมาก'
  },

  {
    id: 15,
    part: 'ส่วนที่ 1',
    category: 'dev-api',
    type: 'อัตนัยสั้น',
    difficulty: 'ปานกลาง',
    isCodeDefault: false,
    points: 10,
    title: 'จงอธิบายบทบาทของ HTML, CSS, JavaScript ในการพัฒนาเว็บแอปพลิเคชัน และอธิบายว่า REST API กับ JSON ทำงานร่วมกันอย่างไรในการเชื่อมโยงข้อมูลเปิดภาครัฐ (Open Data) หรือเชื่อมระบบระหว่างหน่วยงาน',
    contextHtml: '',
    hint: 'เปรียบเทียบ HTML (โครงสร้าง), CSS (ความสวยงาม/จัดวาง), JavaScript (การโต้ตอบ/ตรรกะ) แล้วอธิบาย REST API (HTTP Methods: GET, POST, PUT, DELETE) ที่แลกเปลี่ยนข้อมูลในรูปแบบ JSON (Key-Value) พร้อมยกตัวอย่าง JSON สั้นๆ',
    template: `1. บทบาทของเทคโนโลยีฝั่งเว็บ (Frontend)\n- HTML: ...\n- CSS: ...\n- JavaScript: ...\n\n2. การทำงานร่วมกันของ REST API และ JSON\n- REST API (และ HTTP Methods): ...\n- JSON (พร้อมตัวอย่างสั้นๆ): ...\n\n3. ประโยชน์ต่อการเชื่อมโยงข้อมูลภาครัฐ\n- ...`,
    keywords: [
      { label: 'HTML (โครงสร้างหน้าเว็บ)', patterns: ['html', 'โครงสร้าง'] },
      { label: 'CSS (ตกแต่ง/จัดรูปแบบ)', patterns: ['css', 'ตกแต่ง', 'สวยงาม', 'รูปแบบ', 'layout'] },
      { label: 'JavaScript (โต้ตอบ/Dynamic)', patterns: ['javascript', 'โต้ตอบ', 'interactive', 'คลิก'] },
      { label: 'REST API (HTTP GET/POST/PUT/DELETE)', patterns: ['rest api', 'get', 'post', 'http'] },
      { label: 'JSON (Key-Value แลกเปลี่ยนข้อมูล)', patterns: ['json', 'key', 'value', '{'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบายหน้าที่ HTML (โครงสร้างเนื้อหา), CSS (ตกแต่งสีสัน/เลย์เอาต์), JavaScript (การทำงานโต้ตอบและเรียกข้อมูลแบบ Dynamic) ถูกต้องครบถ้วน', points: 4, autoPatterns: ['html', 'css', 'javascript'] },
      { id: 'r2', text: 'อธิบาย REST API (ช่องทางสื่อสารระหว่างระบบผ่าน HTTP เช่น GET ดึงข้อมูล, POST เพิ่ม, PUT/PATCH แก้ไข, DELETE ลบ) ได้ถูกต้อง', points: 3, autoPatterns: ['rest', 'get', 'post'] },
      { id: 'r3', text: 'อธิบาย JSON (รูปแบบข้อความมาตรฐานแบบ Key-Value ขนาดเล็ก อ่านง่าย ทั้งคนและเครื่อง) พร้อมยกตัวอย่างหรือเชื่อมโยงกับการแลกเปลี่ยน Open Data ระหว่างหน่วยงาน', points: 3, autoPatterns: ['json'] }
    ],
    modelAnswerHtml: `<p><strong>1. บทบาทของเทคโนโลยีเว็บฝั่งผู้ใช้ (Frontend):</strong></p>
<ul>
  <li><strong>HTML (HyperText Markup Language):</strong> กำหนด<em>โครงสร้างและเนื้อหา</em>ของหน้าเว็บ เช่น หัวข้อ ตาราง ฟอร์มกรอกข้อมูล และปุ่มกด</li>
  <li><strong>CSS (Cascading Style Sheets):</strong> กำหนด<em>รูปแบบและความสวยงาม</em> เช่น สี ฟอนต์ การจัดวางเลย์เอาต์ และการรองรับหน้าจอมือถือ (Responsive Design)</li>
  <li><strong>JavaScript:</strong> เพิ่ม<em>ความสามารถในการโต้ตอบ (Interactivity)</em> และตรรกะการทำงาน เช่น การตรวจสอบข้อมูลในฟอร์ม การแสดงกราฟ Dashboard และการดึงข้อมูลจากเซิร์ฟเวอร์ผ่าน API โดยไม่ต้องรีโหลดหน้าใหม่</li>
</ul>
<p><strong>2. การทำงานร่วมกันของ REST API และ JSON:</strong></p>
<ul>
  <li><strong>REST API:</strong> เป็นมาตรฐานช่องทางเชื่อมต่อระหว่างระบบ (Client กับ Server) ผ่านโปรโตคอล HTTP โดยใช้คำสั่งมาตรฐาน ได้แก่ <code>GET</code> (ดึงข้อมูล), <code>POST</code> (สร้างข้อมูลใหม่), <code>PUT/PATCH</code> (แก้ไขข้อมูล) และ <code>DELETE</code> (ลบข้อมูล)</li>
  <li><strong>JSON (JavaScript Object Notation):</strong> เป็นรูปแบบข้อมูลมาตรฐานแบบคู่ <code>"key": "value"</code> ที่มีขนาดเล็ก อ่านเข้าใจง่าย และรองรับทุกภาษาโปรแกรม ตัวอย่างข้อมูลสถิติที่ส่งผ่าน API:</li>
</ul>
<pre><code>{
  "subdistrict": "มาบตาพุด",
  "fiscal_year": 2569,
  "elderly_count": 4250
}</code></pre>
<p><strong>3. ประโยชน์ต่อหน่วยงานท้องถิ่น:</strong> ทำให้ระบบของเทศบาลสามารถเชื่อมโยงข้อมูลกับหน่วยงานภายนอก (เช่น Open Data ภาครัฐ หรือระบบ Dashboard) ได้อัตโนมัติ ลดการส่งไฟล์ Excel ซ้ำซ้อน และมั่นใจได้ว่าทุกฝ่ายใช้ข้อมูลชุดเดียวกันแบบเรียลไทม์</p>`,
    modelAnswerPlain: `1. HTML = โครงสร้างเนื้อหา, CSS = ตกแต่งและจัดเลย์เอาต์, JavaScript = การโต้ตอบและเรียก API\n2. REST API = ช่องทางเชื่อมระบบผ่าน HTTP (GET/POST/PUT/DELETE) โดยส่ง-รับข้อมูลในรูปแบบ JSON (Key-Value ขนาดเล็กเป็นมาตรฐานสากล)\n3. ประโยชน์: เชื่อมโยง Open Data และ Dashboard ระหว่างหน่วยงานได้อัตโนมัติ ลดการกรอกข้อมูลซ้ำ`,
    proTip: 'การเขียนตัวอย่าง JSON 3-4 บรรทัดประกอบคำตอบในข้อสอบอัตนัยช่วยเพิ่มความน่าเชื่อถือและทำให้คำตอบดูเป็นมืออาชีพมาก'
  },

  // ===================== หมวด 5: กฎหมายดิจิทัลและรัฐบาลดิจิทัล =====================
  {
    id: 16,
    part: 'ส่วนที่ 2',
    category: 'law-gov',
    type: 'อัตนัยสั้น',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'ตาม พ.ร.บ. ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ พ.ศ. 2550 (และที่แก้ไขเพิ่มเติม พ.ศ. 2560) จงอธิบาย (1) ความผิดฐานเข้าถึงระบบ/ข้อมูลโดยมิชอบ และมาตรา 14 (2) หน้าที่ของผู้ให้บริการในการเก็บรักษาข้อมูลจราจรทางคอมพิวเตอร์ (Log File) ต้องเก็บกี่วัน และในกรณีจำเป็นพนักงานเจ้าหน้าที่มีอำนาจสั่งเก็บได้สูงสุดกี่ปี?',
    contextHtml: '',
    hint: 'เน้นตัวเลขและมาตราสำคัญให้เป๊ะ: เข้าถึงระบบ/ข้อมูลโดยมิชอบ (ม.5-ม.8), มาตรา 14 (นำเข้าข้อมูลปลอม/เท็จ/กระทบความมั่นคง/ลามก), Log File (มาตรา 26) เก็บไม่น้อยกว่า 90 วัน และกรณีจำเป็นสั่งเก็บเพิ่มได้ไม่เกิน 2 ปี',
    template: `1. ความผิดสำคัญตาม พ.ร.บ. คอมพิวเตอร์ฯ:\n- การเข้าถึงระบบ/ข้อมูลโดยมิชอบ: ...\n- มาตรา 14 (การนำเข้าข้อมูลอันเป็นเท็จ): ...\n\n2. หน้าที่การเก็บรักษาข้อมูลจราจรทางคอมพิวเตอร์ (Log File):\n- ระยะเวลาขั้นต่ำ: ...\n- กรณีจำเป็นพนักงานเจ้าหน้าที่สั่งเก็บเพิ่มเติม: ...\n- การประยุกต์ใช้ในหน่วยงานเทศบาล: ...`,
    keywords: [
      { label: 'เข้าถึงระบบ/ข้อมูลโดยมิชอบ', patterns: ['เข้าถึงระบบ', 'เข้าถึงข้อมูล', 'โดยมิชอบ'] },
      { label: 'มาตรา 14 (ข้อมูลอันเป็นเท็จ/ปลอม)', patterns: ['มาตรา 14', 'ม.14', 'อันเป็นเท็จ', 'บิดเบือน', 'ปลอม'] },
      { label: 'Log File ไม่น้อยกว่า 90 วัน', patterns: ['90 วัน', 'เก้าสิบวัน', '90วัน'] },
      { label: 'กรณีจำเป็นสั่งเก็บได้ไม่เกิน 2 ปี', patterns: ['2 ปี', 'สองปี', '2ปี'] },
      { label: 'ข้อมูลจราจรทางคอมพิวเตอร์ / มาตรา 26', patterns: ['จราจรทางคอมพิวเตอร์', 'log', 'มาตรา 26'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบายความผิดฐานเข้าถึงระบบคอมพิวเตอร์หรือข้อมูลคอมพิวเตอร์ที่มีมาตรการป้องกันโดยมิชอบได้ถูกต้อง', points: 2, autoPatterns: ['เข้าถึง', 'โดยมิชอบ'] },
      { id: 'r2', text: 'อธิบายสาระสำคัญมาตรา 14 (นำเข้าข้อมูลบิดเบือน/ปลอม/อันเป็นเท็จที่ก่อให้เกิดความเสียหายต่อประชาชน ความมั่นคง หรือบริการสาธารณะ รวมถึงข้อมูลลามกและส่งต่อข้อมูลที่รู้อยู่แล้วว่าเป็นเท็จ)', points: 3, autoPatterns: ['มาตรา 14', 'เท็จ'] },
      { id: 'r3', text: 'ระบุระยะเวลาเก็บข้อมูลจราจรทางคอมพิวเตอร์ (Log File) ถูกต้อง: ไม่น้อยกว่า 90 วัน นับแต่วันที่ข้อมูลเข้าสู่ระบบ', points: 3, autoPatterns: ['90'] },
      { id: 'r4', text: 'ระบุข้อยกเว้นกรณีจำเป็น: พนักงานเจ้าหน้าที่สั่งให้เก็บเพิ่มเติมเป็นกรณีเฉพาะรายได้ แต่ไม่เกิน 2 ปี (และเชื่อมโยงการตั้งค่า Syslog/Wi-Fi Log ของเทศบาล)', points: 2, autoPatterns: ['2 ปี', '2ปี'] }
    ],
    modelAnswerHtml: `<p><strong>1. ความผิดสำคัญตาม พ.ร.บ. คอมพิวเตอร์ฯ พ.ศ. 2550 (แก้ไขเพิ่มเติม พ.ศ. 2560):</strong></p>
<ul>
  <li><strong>การเข้าถึงระบบ/ข้อมูลโดยมิชอบ (มาตรา 5–8):</strong> การแอบเข้าถึงระบบคอมพิวเตอร์หรือข้อมูลที่มีมาตรการป้องกันไว้โดยเฉพาะโดยไม่มีสิทธิ์ การล่วงรู้และเปิดเผยมาตรการป้องกัน หรือการดักรับข้อมูลระหว่างส่ง</li>
  <li><strong>มาตรา 14 (การนำเข้าข้อมูลอันเป็นเท็จ/ผิดกฎหมาย):</strong> ครอบคลุมการทุจริตหรือหลอกลวงนำเข้าข้อมูลบิดเบือน/ปลอม หรือข้อมูลอันเป็นเท็จในประการที่น่าจะเกิดความเสียหายแก่ประชาชน ความมั่นคงปลอดภัยของประเทศ ความปลอดภัยสาธารณะ หรือก่อให้เกิดความตื่นตระหนก รวมถึงข้อมูลลามกที่ประชาชนเข้าถึงได้ และการเผยแพร่/ส่งต่อข้อมูลโดยรู้อยู่แล้วว่าเป็นข้อมูลดังกล่าว</li>
</ul>
<p><strong>2. หน้าที่ในการเก็บรักษาข้อมูลจราจรทางคอมพิวเตอร์ (Log File — มาตรา 26):</strong></p>
<ul>
  <li>ผู้ให้บริการ (รวมถึงหน่วยงานรัฐที่ให้บริการเครือข่ายอินเทอร์เน็ต/Wi-Fi แก่เจ้าหน้าที่หรือประชาชน) ต้องเก็บรักษาข้อมูลจราจรทางคอมพิวเตอร์ไว้ <strong>ไม่น้อยกว่า 90 วัน</strong> นับแต่วันที่ข้อมูลนั้นเข้าสู่ระบบคอมพิวเตอร์</li>
  <li>ในกรณีจำเป็น พนักงานเจ้าหน้าที่จะสั่งให้ผู้ให้บริการเก็บรักษาข้อมูลจราจรฯ ไว้เกิน 90 วัน เป็นกรณีพิเศษเฉพาะรายและเฉพาะคราวได้ แต่ต้อง<strong>ไม่เกิน 2 ปี</strong></li>
</ul>
<p><strong>การนำไปปฏิบัติในเทศบาล:</strong> นักวิชาการคอมพิวเตอร์ต้องตั้งค่าระบบ Centralized Log Server (Syslog) เพื่อบันทึกการเข้าใช้งานเครือข่าย/Wi-Fi และตั้งเวลา Server ให้ตรงตามมาตรฐาน (NTP) เพื่อให้ Log ใช้เป็นพยานหลักฐานได้ตามกฎหมาย</p>`,
    modelAnswerPlain: `1. ความผิดสำคัญ: การเข้าถึงระบบ/ข้อมูลโดยมิชอบ (ม.5-8) และมาตรา 14 (นำเข้า/ส่งต่อข้อมูลบิดเบือน ปลอม อันเป็นเท็จกระทบประชาชนหรือความมั่นคง หรือข้อมูลลามก)\n2. การเก็บ Log File (ม.26): เก็บไม่น้อยกว่า 90 วัน นับแต่วันที่ข้อมูลเข้าสู่ระบบ และกรณีจำเป็นพนักงานเจ้าหน้าที่สั่งเก็บเฉพาะรายได้ไม่เกิน 2 ปี\n3. การปฏิบัติ: ตั้งค่า Log Server และซิงก์เวลา NTP ให้ถูกต้อง`,
    proTip: 'จำตัวเลขทองคำของ พ.ร.บ. คอมฯ: "90 วัน (ขั้นต่ำ) — 2 ปี (กรณีจำเป็นสูงสุด)" และอย่าลืมเสริมเรื่อง "การเทียบเวลามาตรฐาน (NTP)" สำหรับการเก็บ Log ของหน่วยงาน!'
  },

  {
    id: 17,
    part: 'ส่วนที่ 2',
    category: 'law-gov',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) จงอธิบายบทบาทและหน้าที่ความรับผิดชอบของ Data Controller, Data Processor และ DPO พร้อมยกตัวอย่างเทียบเคียงกับโครงสร้างการทำงานของเทศบาลนครมาบตาพุด',
    contextHtml: '',
    hint: 'อธิบายทั้ง 3 บทบาทให้แยกกันชัดเจน: Controller (ผู้ตัดสินใจเก็บ-ใช้-เปิดเผย = เทศบาลฯ), Processor (ผู้ทำตามคำสั่ง Controller = บริษัทพัฒนาซอฟต์แวร์/Cloud), DPO (เจ้าหน้าที่คุ้มครองข้อมูล = ที่ปรึกษาและผู้ตรวจสอบการปฏิบัติตาม PDPA)',
    template: `บทบาทตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA):\n\n1. Data Controller (ผู้ควบคุมข้อมูลส่วนบุคคล):\n- หน้าที่: ...\n- ตัวอย่างในบริบทเทศบาล: ...\n\n2. Data Processor (ผู้ประมวลผลข้อมูลส่วนบุคคล):\n- หน้าที่: ...\n- ตัวอย่างในบริบทเทศบาล: ...\n\n3. DPO (เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล):\n- หน้าที่: ...\n- ตัวอย่างในบริบทเทศบาล: ...`,
    keywords: [
      { label: 'Data Controller (ผู้ควบคุมข้อมูล / ตัดสินใจ)', patterns: ['data controller', 'ผู้ควบคุมข้อมูล', 'ตัดสินใจ'] },
      { label: 'Data Processor (ผู้ประมวลผล / ทำตามคำสั่ง)', patterns: ['data processor', 'ผู้ประมวลผล', 'ตามคำสั่ง'] },
      { label: 'DPO (เจ้าหน้าที่คุ้มครองข้อมูล)', patterns: ['dpo', 'เจ้าหน้าที่คุ้มครองข้อมูล'] },
      { label: 'ตัวอย่างบริบทเทศบาล/ผู้รับจ้าง', patterns: ['เทศบาล', 'บริษัท', 'ผู้รับจ้าง', 'cloud', 'สคส'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบาย Data Controller (ผู้มีอำนาจหน้าที่ตัดสินใจเกี่ยวกับการเก็บ รวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคล) + เทียบเคียงคือ "เทศบาลนครมาบตาพุด"', points: 3.5, autoPatterns: ['controller', 'ผู้ควบคุม'] },
      { id: 'r2', text: 'อธิบาย Data Processor (ผู้ดำเนินการเก็บ ใช้ เปิดเผยตามคำสั่งหรือในนามของ Controller) + เทียบเคียง เช่น บริษัท Outsource พัฒนาระบบหรือผู้ให้บริการ Cloud', points: 3.5, autoPatterns: ['processor', 'ผู้ประมวลผล'] },
      { id: 'r3', text: 'อธิบาย DPO (Data Protection Officer: ให้คำแนะนำ ตรวจสอบการปฏิบัติตามกฎหมาย ประสานงาน สคส. และรับเรื่องเจ้าของข้อมูล) โดยหน่วยงานรัฐต้องแต่งตั้ง', points: 3, autoPatterns: ['dpo', 'คุ้มครองข้อมูล'] }
    ],
    modelAnswerHtml: `<p>พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (<strong>PDPA</strong>) กำหนดบทบาทหลัก 3 ตำแหน่ง ดังนี้:</p>
<ol>
  <li><strong>Data Controller (ผู้ควบคุมข้อมูลส่วนบุคคล):</strong>
    <ul>
      <li><strong>บทบาท:</strong> บุคคลหรือนิติบุคคลที่มีอำนาจหน้าที่<em>ตัดสินใจ</em>เกี่ยวกับการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคล และต้องรับผิดชอบดูแลความมั่นคงปลอดภัย รวมถึงแจ้งเหตุละเมิดข้อมูล (Data Breach) ภายใน 72 ชั่วโมง</li>
      <li><strong>บริบทเทศบาล:</strong> คือ <strong>เทศบาลนครมาบตาพุด</strong> (ในฐานะนิติบุคคล) ที่กำหนดนโยบายและวัตถุประสงค์ในการจัดเก็บข้อมูลทะเบียนราษฎร สถิติชุมชน และคำร้องเรียน</li>
    </ul>
  </li>
  <li><strong>Data Processor (ผู้ประมวลผลข้อมูลส่วนบุคคล):</strong>
    <ul>
      <li><strong>บทบาท:</strong> บุคคลหรือนิติบุคคลที่ดำเนินการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคล <em>ตามคำสั่งหรือในนามของผู้ควบคุมข้อมูล</em> เท่านั้น ไม่สามารถนำข้อมูลไปใช้เพื่อวัตถุประสงค์ของตนเองได้</li>
      <li><strong>บริบทเทศบาล:</strong> เช่น บริษัทเอกชนผู้รับจ้างพัฒนาเว็บไซต์/ระบบฐานข้อมูล, ผู้ให้บริการ Cloud Hosting หรือบริษัทภายนอกที่เทศบาลจ้างให้จัดทำแบบสำรวจข้อมูล</li>
    </ul>
  </li>
  <li><strong>DPO (Data Protection Officer — เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล):</strong>
    <ul>
      <li><strong>บทบาท:</strong> ทำหน้าที่ให้คำแนะนำแก่หน่วยงานและเจ้าหน้าที่ ตรวจสอบการดำเนินงานให้เป็นไปตาม PDPA ประสานงานกับสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) และเป็นจุดติดต่อของประชาชนเจ้าของข้อมูล</li>
      <li><strong>บริบทเทศบาล:</strong> เนื่องจากเทศบาลเป็นหน่วยงานของรัฐตามประกาศคณะกรรมการฯ จึงต้องมีการแต่งตั้ง DPO ประจำหน่วยงานเพื่อกำกับดูแลการปฏิบัติตามกฎหมายอย่างเป็นอิสระ</li>
    </ul>
  </li>
</ol>`,
    modelAnswerPlain: `1. Data Controller (ผู้ควบคุมข้อมูล): ผู้มีอำนาจตัดสินใจเก็บ/ใช้/เปิดเผย (เช่น เทศบาลนครมาบตาพุด)\n2. Data Processor (ผู้ประมวลผลข้อมูล): ผู้ดำเนินการตามคำสั่งของ Controller เท่านั้น (เช่น บริษัทรับจ้างทำระบบ/Cloud)\n3. DPO (เจ้าหน้าที่คุ้มครองข้อมูล): ให้คำแนะนำ ตรวจสอบการปฏิบัติตาม PDPA และประสานงาน สคส. (หน่วยงานรัฐต้องแต่งตั้ง)`,
    proTip: 'จำหลักแยกง่ายๆ: "Controller = เจ้าของคำสั่ง (เทศบาล)", "Processor = ผู้ทำตามคำสั่ง (Vendor/Outsource)", "DPO = กรรมการผู้ดูแลความถูกต้องตามกฎหมาย"'
  },

  {
    id: 18,
    part: 'ส่วนที่ 2',
    category: 'law-gov',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ปานกลาง',
    isCodeDefault: false,
    points: 10,
    title: 'ในงานสำรวจข้อมูลประชากรและสวัสดิการของกองยุทธศาสตร์ฯ จงอธิบายหลักการขอความยินยอม (Consent) และความแตกต่างระหว่างข้อมูลส่วนบุคคลทั่วไปกับข้อมูลส่วนบุคคลอ่อนไหว (Sensitive Data) พร้อมแนวทางป้องกันไม่ให้ละเมิด PDPA',
    contextHtml: '',
    hint: 'ระบุตัวอย่าง Sensitive Data (เชื้อชาติ ศาสนา ประวัติสุขภาพ ความพิการ พันธุกรรม ชีวภาพ ประวัติอาชญากรรม), หลักขอ Consent (แจ้งวัตถุประสงค์ชัดเจน แยกส่วน ไม่บังคับ ถอนคืนได้) และแนวทางทำสถิติอย่างปลอดภัย (Anonymization / Data Minimization)',
    template: `1. ความแตกต่างระหว่างข้อมูลส่วนบุคคลทั่วไป และ Sensitive Data:\n- ข้อมูลส่วนบุคคลทั่วไป: ...\n- ข้อมูลส่วนบุคคลอ่อนไหว (Sensitive Data): ...\n\n2. หลักการขอความยินยอม (Consent):\n- ...\n\n3. แนวทางปฏิบัติในงานสำรวจและทำสถิติของเทศบาล:\n- ...`,
    keywords: [
      { label: 'Sensitive Data (เชื้อชาติ ศาสนา สุขภาพ ฯลฯ)', patterns: ['sensitive', 'อ่อนไหว', 'เชื้อชาติ', 'ศาสนา', 'สุขภาพ'] },
      { label: 'Consent (ชัดแจ้ง/แจ้งวัตถุประสงค์/ถอนคืนได้)', patterns: ['consent', 'ความยินยอม', 'วัตถุประสงค์', 'ถอน'] },
      { label: 'ฐานกฎหมายอื่น (ภารกิจเพื่อประโยชน์สาธารณะ)', patterns: ['สาธารณะ', 'หน้าที่ตามกฎหมาย', 'ฐานกฎหมาย'] },
      { label: 'Data Minimization / Anonymization (เก็บเท่าที่จำเป็น/ไม่ระบุตัวตน)', patterns: ['เท่าที่จำเป็น', 'ไม่ระบุตัวตน', 'anonym', 'ปกปิด', 'สิทธิ์เข้าถึง'] }
    ],
    rubric: [
      { id: 'r1', text: 'แยกความต่างข้อมูลส่วนบุคคลทั่วไป (ชื่อ เลขบัตร ปชช. เบอร์โทร ที่อยู่) กับ Sensitive Data (เชื้อชาติ ศาสนา ประวัติสุขภาพ ความพิการ ข้อมูลชีวภาพ ประวัติอาชญากรรม) ได้ถูกต้อง', points: 3, autoPatterns: ['อ่อนไหว', 'สุขภาพ', 'ศาสนา'] },
      { id: 'r2', text: 'อธิบายหลักการขอ Consent ที่ถูกต้อง (ต้องขอโดยชัดแจ้งเป็นหนังสือหรืออิเล็กทรอนิกส์ แจ้งวัตถุประสงค์ชัดเจน ภาษาเข้าใจง่าย แยกจากข้อความอื่น และถอนความยินยอมได้)', points: 3, autoPatterns: ['consent', 'ความยินยอม', 'วัตถุประสงค์'] },
      { id: 'r3', text: 'ระบุว่า Sensitive Data ห้ามเก็บโดยไม่ได้รับความยินยอมโดยชัดแจ้ง (Explicit Consent) เว้นแต่มีข้อยกเว้นตามกฎหมาย (เช่น เพื่อประโยชน์สาธารณะด้านสาธารณสุข/สวัสดิการ)', points: 2, autoPatterns: ['ชัดแจ้ง', 'กฎหมาย', 'สาธารณะ'] },
      { id: 'r4', text: 'เสนอแนวทางป้องกันในงานสถิติเทศบาล เช่น เก็บเท่าที่จำเป็น (Data Minimization), ทำข้อมูลนิรนาม (Anonymization) ก่อนเผยแพร่ Dashboard/Open Data และจำกัดสิทธิ์เข้าถึง', points: 2, autoPatterns: ['เท่าที่จำเป็น', 'ไม่ระบุตัวตน', 'anonym', 'สิทธิ์'] }
    ],
    modelAnswerHtml: `<p><strong>1. ข้อมูลส่วนบุคคลทั่วไป vs ข้อมูลส่วนบุคคลอ่อนไหว (Sensitive Data):</strong></p>
<ul>
  <li><strong>ข้อมูลส่วนบุคคลทั่วไป:</strong> ข้อมูลที่สามารถระบุตัวตนบุคคลได้ทั้งทางตรงและทางอ้อม เช่น ชื่อ-นามสกุล เลขประจำตัวประชาชน ที่อยู่ หมายเลขโทรศัพท์</li>
  <li><strong>ข้อมูลส่วนบุคคลอ่อนไหว (Sensitive Data — มาตรา 26):</strong> ข้อมูลที่มีความละเอียดอ่อนสูงและอาจนำไปสู่การเลือกปฏิบัติได้ เช่น <strong>เชื้อชาติ เผ่าพันธุ์ ความคิดเห็นทางการเมือง ศาสนา ประวัติสุขภาพ ความพิการ พันธุกรรม ข้อมูลชีวภาพ (ลายนิ้วมือ/สแกนหน้า) และประวัติอาชญากรรม</strong> กฎหมายห้ามเก็บรวบรวมโดยไม่ได้รับ<em>ความยินยอมโดยชัดแจ้ง (Explicit Consent)</em> เว้นแต่เข้าข้อยกเว้นตามกฎหมาย</li>
</ul>
<p><strong>2. หลักการขอความยินยอม (Consent):</strong></p>
<ul>
  <li>ต้องขออย่างชัดแจ้ง (เป็นหนังสือหรือระบบอิเล็กทรอนิกส์) ก่อนหรือในขณะเก็บรวบรวมข้อมูล</li>
  <li>ต้องแจ้งวัตถุประสงค์ในการเก็บและระยะเวลาจัดเก็บให้ชัดเจน ด้วยภาษาที่เข้าใจง่าย และแยกส่วนจากข้อความเงื่อนไขอื่น</li>
  <li>ต้องเป็นไปโดยสมัครใจ ไม่บังคับหรือหลอกลวง และเจ้าของข้อมูลสามารถ<strong>ถอนความยินยอมได้ทุกเมื่อ</strong></li>
</ul>
<p><strong>3. แนวทางป้องกันการละเมิด PDPA ในงานสถิติของกองยุทธศาสตร์ฯ:</strong></p>
<ol>
  <li><strong>เก็บเท่าที่จำเป็น (Data Minimization):</strong> หลีกเลี่ยงการเก็บ Sensitive Data หากไม่จำเป็นต่อการจัดทำแผนพัฒนาหรือสวัสดิการ</li>
  <li><strong>แจ้งประกาศความเป็นส่วนตัว (Privacy Notice):</strong> แสดงชัดเจนในแบบสำรวจและเว็บไซต์เทศบาล (รวมถึงระบุฐานกฎหมายกรณีปฏิบัติภารกิจเพื่อประโยชน์สาธารณะ)</li>
  <li><strong>ทำข้อมูลนิรนาม (Anonymization):</strong> ก่อนนำข้อมูลไปแสดงผลบน Dashboard หรือเผยแพร่เป็น Open Data ต้องตัดข้อมูลที่ระบุตัวบุคคลออกทั้งหมด แสดงเฉพาะผลรวมเชิงสถิติ</li>
</ol>`,
    modelAnswerPlain: `1. ข้อมูลทั่วไป (ชื่อ เลขบัตร ที่อยู่) vs Sensitive Data (เชื้อชาติ ศาสนา สุขภาพ ความพิการ ชีวภาพ ประวัติอาชญากรรม — ต้องขอ Explicit Consent เว้นแต่เข้าข้อยกเว้นกฎหมาย)\n2. หลัก Consent: แจ้งวัตถุประสงค์ชัดเจน แยกส่วน ภาษาเข้าใจง่าย สมัครใจ และถอนคืนได้\n3. การปฏิบัติในงานสถิติ: เก็บเท่าที่จำเป็น (Data Minimization), มี Privacy Notice และทำ Anonymization ไม่ให้ระบุตัวบุคคลก่อนเผยแพร่ Open Data/Dashboard`,
    proTip: 'การนำคำว่า "Anonymization (การทำให้เป็นข้อมูลนิรนาม)" มาเชื่อมระหว่างงานสถิติ/Open Data กับกฎหมาย PDPA จะทำให้คำตอบของคุณโดดเด่นและครอบคลุมทั้งสองมิติ'
  },

  {
    id: 19,
    part: 'ส่วนที่ 2',
    category: 'law-gov',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ปานกลาง',
    isCodeDefault: false,
    points: 10,
    title: 'ตาม พ.ร.บ. การบริหารงานและการให้บริการภาครัฐผ่านระบบดิจิทัล พ.ศ. 2562 จงอธิบายแนวคิด Open Data (ข้อมูลเปิดภาครัฐ) และรัฐบาลดิจิทัล (e-Government) ว่าช่วยเพิ่มความโปร่งใสและยกระดับการให้บริการประชาชนในเขตเทศบาลได้อย่างไร?',
    contextHtml: '',
    hint: 'อธิบายหลักการของ Open Data (เปิดเผยฟรี อยู่ในรูปแบบ Machine-readable เช่น CSV/JSON/API ไม่ติดข้อมูลส่วนบุคคล) และ e-Government (บริการออนไลน์ครบวงจร ลดกระดาษ เชื่อมโยงข้อมูลไม่ต้องยื่นสำเนาซ้ำซ้อน) พร้อมยกตัวอย่างชุดข้อมูลเปิดของเทศบาล',
    template: `1. แนวคิด Open Data (ข้อมูลเปิดภาครัฐ):\n- ความหมายและลักษณะสำคัญ: ...\n- ตัวอย่างชุดข้อมูลที่เทศบาลควรเปิดเผย: ...\n\n2. แนวคิดรัฐบาลดิจิทัล (e-Government):\n- ความหมายและหลักการสำคัญ: ...\n\n3. ประโยชน์ด้านความโปร่งใสและการให้บริการประชาชน:\n- ...`,
    keywords: [
      { label: 'Open Data (เปิดเผยฟรี/เข้าถึงได้/นำไปต่อยอดได้)', patterns: ['open data', 'ข้อมูลเปิด'] },
      { label: 'Machine-readable (CSV/JSON/API)', patterns: ['machine', 'csv', 'json', 'api', 'เครื่องอ่านได้'] },
      { label: 'e-Government / บริการดิจิทัล / One-Stop', patterns: ['e-government', 'รัฐบาลดิจิทัล', 'บริการออนไลน์', 'paperless', 'ลดกระดาษ'] },
      { label: 'ความโปร่งใส / ตรวจสอบได้ / ลดซ้ำซ้อน', patterns: ['โปร่งใส', 'ตรวจสอบ', 'ซ้ำซ้อน', 'ประชาชน'] }
    ],
    rubric: [
      { id: 'r1', text: 'อธิบายแนวคิด Open Data ได้ถูกต้อง (เปิดเผยข้อมูลสาธารณะที่ไม่ละเมิด PDPA/ความมั่นคง ให้ประชาชนเข้าถึงฟรี นำไปวิเคราะห์ต่อยอดได้ ในรูปแบบที่เครื่องอ่านได้ เช่น CSV, JSON, API)', points: 3.5, autoPatterns: ['open data', 'csv', 'json', 'เครื่อง'] },
      { id: 'r2', text: 'อธิบายแนวคิดรัฐบาลดิจิทัล (e-Government) ตาม พ.ร.บ. พ.ศ. 2562 (ยกระดับงานหลังบ้านและการให้บริการประชาชนผ่านระบบดิจิทัล เชื่อมโยงข้อมูลระหว่างหน่วยงาน ลดเอกสารสำเนา)', points: 3.5, autoPatterns: ['e-government', 'รัฐบาลดิจิทัล', 'เชื่อมโยง'] },
      { id: 'r3', text: 'ยกตัวอย่างการประยุกต์ในเทศบาล (เช่น เปิดเผยข้อมูลงบประมาณ/แผนพัฒนา/จุดแจ้งซ่อม/คุณภาพสิ่งแวดล้อม, บริการยื่นคำร้องออนไลน์) และสรุปประโยชน์ด้านความโปร่งใสและความสะดวกของประชาชน', points: 3, autoPatterns: ['โปร่งใส', 'งบประมาณ', 'ประชาชน'] }
    ],
    modelAnswerHtml: `<p><strong>1. แนวคิด Open Data (ข้อมูลเปิดภาครัฐ):</strong></p>
<ul>
  <li>คือการเปิดเผยข้อมูลของหน่วยงานรัฐที่ไม่มีผลกระทบต่อความมั่นคงและไม่ละเมิดข้อมูลส่วนบุคคล (PDPA) ให้ประชาชน ภาคธุรกิจ และนักวิจัยเข้าถึง ใช้งาน และนำไปต่อยอดได้โดยไม่มีค่าใช้จ่าย</li>
  <li><strong>ลักษณะสำคัญ:</strong> ต้องจัดทำในรูปแบบที่คอมพิวเตอร์ประมวลผลได้ทันที (<strong>Machine-Readable</strong>) เช่น <code>CSV</code>, <code>JSON</code>, <code>XLSX</code> หรือ <code>API</code> แทนการสแกนเป็นไฟล์รูปภาพ PDF เพียงอย่างเดียว</li>
  <li><em>ตัวอย่างข้อมูลเปิดของเทศบาลนครมาบตาพุด:</em> แผนพัฒนาท้องถิ่น, ข้อมูลการจัดสรรงบประมาณและจัดซื้อจัดจ้าง, สถิติประชากรรายชุมชน, ข้อมูลคุณภาพอากาศ/สิ่งแวดล้อม และสถิติเรื่องร้องเรียน</li>
</ul>
<p><strong>2. แนวคิดรัฐบาลดิจิทัล (e-Government) ตาม พ.ร.บ.ฯ พ.ศ. 2562:</strong></p>
<ul>
  <li>มุ่งเน้นการบูรณาการและเชื่อมโยงฐานข้อมูลระหว่างหน่วยงานรัฐ (Data Exchange) เพื่อให้ประชาชนไม่ต้องยื่นสำเนาเอกสารซ้ำซ้อน (Once-Only Principle)</li>
  <li>ปรับเปลี่ยนกระบวนงานสู่ระบบอิเล็กทรอนิกส์ (Paperless) และให้บริการประชาชนแบบเบ็ดเสร็จผ่านช่องทางออนไลน์ (e-Service) เช่น ยื่นคำร้อง ชำระภาษีท้องถิ่น หรือติดตามสถานะเรื่องร้องเรียนได้ตลอด 24 ชั่วโมง</li>
</ul>
<p><strong>3. ประโยชน์ด้านความโปร่งใสและการให้บริการ:</strong> ช่วยให้ประชาชนตรวจสอบการใช้งบประมาณและการดำเนินงานของเทศบาลได้อย่างเปิดเผย ลดโอกาสการทุจริต ลดระยะเวลาและค่าใช้จ่ายในการเดินทางติดต่อราชการ และเปิดโอกาสให้ชุมชนมีส่วนร่วมพัฒนาท้องถิ่นด้วยข้อมูลจริง</p>`,
    modelAnswerPlain: `1. Open Data: เปิดเผยข้อมูลสาธารณะ(ไม่ละเมิด PDPA) ฟรีในรูปแบบ Machine-readable (CSV/JSON/API) เช่น งบประมาณ แผนพัฒนา สถิติชุมชน\n2. e-Government (พ.ร.บ. 2562): เชื่อมโยงข้อมูลภาครัฐ ลดเอกสารซ้ำซ้อน(Paperless) ให้บริการออนไลน์ 24 ชม.\n3. ประโยชน์: เพิ่มความโปร่งใส ตรวจสอบได้ ประชาชนรับบริการสะดวกรวดเร็ว และมีส่วนร่วมพัฒนาท้องถิ่น`,
    proTip: 'คำว่า "Machine-Readable (เช่น CSV/JSON/API แทนการสแกน PDF ภาพ)" คือจุดเด่นที่บ่งบอกว่าคุณเข้าใจ Open Data ในระดับนักวิชาการคอมพิวเตอร์อย่างแท้จริง'
  },

  // ===================== หมวด 6: บริบทกองยุทธศาสตร์ฯ & วิเคราะห์ปลายเปิด =====================
  {
    id: 20,
    part: 'ส่วนที่ 2',
    category: 'strategy',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'ในบริบทของ "กองยุทธศาสตร์และงบประมาณ (งานสถิติข้อมูลและสารสนเทศ)" เทศบาลนครมาบตาพุด การเก็บรวบรวมและวิเคราะห์สถิติข้อมูลประชากร เศรษฐกิจ และสังคมในพื้นที่มีความสำคัญอย่างไรต่อการจัดทำ "แผนพัฒนาท้องถิ่น" "งบประมาณ" และ "ตัวชี้วัด (KPI)"?',
    contextHtml: '',
    hint: 'เชื่อมโยงข้อมูล 3 ด้าน (ประชากร/เศรษฐกิจ/สังคม ในพื้นที่เมืองอุตสาหกรรม-ชุมชนอย่างมาบตาพุด) เข้ากับ 3 ภารกิจหลักของกอง (1. แผนพัฒนาท้องถิ่น 2. การจัดสรรงบประมาณ 3. การตั้งและติดตาม KPI) ให้เห็นภาพชัดเจน',
    template: `เกริ่นนำ:\n- บทบาทของข้อมูลสถิติในพื้นที่เทศบาลนครมาบตาพุด...\n\n1. ความสำคัญต่อการจัดทำแผนพัฒนาท้องถิ่น:\n- ...\n\n2. ความสำคัญต่อการจัดทำและจัดสรรงบประมาณ:\n- ...\n\n3. ความสำคัญต่อการกำหนดและติดตามตัวชี้วัด (KPI):\n- ...\n\nสรุป:\n- ...`,
    keywords: [
      { label: 'แผนพัฒนาท้องถิ่น', patterns: ['แผนพัฒนา', 'ยุทธศาสตร์'] },
      { label: 'การจัดทำ/จัดสรรงบประมาณ', patterns: ['งบประมาณ', 'จัดสรร', 'คุ้มค่า'] },
      { label: 'ตัวชี้วัด (KPI) / ประเมินผล', patterns: ['kpi', 'ตัวชี้วัด', 'ประเมินผล', 'ติดตาม'] },
      { label: 'ข้อมูลประชากร/เศรษฐกิจ/สังคม', patterns: ['ประชากร', 'เศรษฐกิจ', 'สังคม', 'ผู้สูงอายุ', 'อุตสาหกรรม'] },
      { label: 'การตัดสินใจบนฐานข้อมูล (Data-driven)', patterns: ['ตัดสินใจ', 'ฐานข้อมูล', 'ตรงจุด', 'ข้อเท็จจริง'] }
    ],
    rubric: [
      { id: 'r1', text: 'เชื่อมโยงบริบทข้อมูล 3 ด้าน (ประชากร เศรษฐกิจ สังคม/สิ่งแวดล้อม) ของพื้นที่เทศบาลนครมาบตาพุดได้ชัดเจน', points: 2, autoPatterns: ['ประชากร', 'เศรษฐกิจ', 'สังคม'] },
      { id: 'r2', text: 'อธิบายการใช้ข้อมูลประกอบการจัดทำ "แผนพัฒนาท้องถิ่น" (วิเคราะห์ปัญหา ความต้องการจริงของชุมชน และแนวโน้มอนาคต)', points: 2.5, autoPatterns: ['แผนพัฒนา'] },
      { id: 'r3', text: 'อธิบายการใช้ข้อมูลประกอบการจัดทำ "งบประมาณ" (จัดลำดับความสำคัญ จัดสรรงบอย่างคุ้มค่า ลดโครงการซ้ำซ้อน)', points: 2.5, autoPatterns: ['งบประมาณ'] },
      { id: 'r4', text: 'อธิบายการใช้ข้อมูลในการตั้งค่าเป้าหมายและติดตาม "ตัวชี้วัด (KPI)" เพื่อประเมินผลสัมฤทธิ์ของโครงการอย่างเป็นรูปธรรม', points: 2, autoPatterns: ['kpi', 'ตัวชี้วัด'] },
      { id: 'r5', text: 'ตอบอย่างมีโครงสร้าง (เกริ่นนำ → ประเด็น 1, 2, 3 → สรุปประโยชน์ต่อหน่วยงาน)', points: 1, autoPatterns: ['สรุป', '1.', '2.', '3.'] }
    ],
    modelAnswerHtml: `<p><strong>เกริ่นนำ:</strong> เทศบาลนครมาบตาพุดเป็นพื้นที่ที่มีพลวัตสูงทั้งด้านชุมชนและอุตสาหกรรม ข้อมูลสถิติประชากร เศรษฐกิจ และสังคมที่ถูกต้องและเป็นปัจจุบันจึงเป็นรากฐานสำคัญของการบริหารงานบนฐานข้อมูล (Data-Driven Governance) ของกองยุทธศาสตร์และงบประมาณ ดังนี้:</p>
<ol>
  <li><strong>การประกอบการจัดทำแผนพัฒนาท้องถิ่น:</strong> ข้อมูลสถิติช่วยให้วิเคราะห์สภาพปัญหาและความต้องการที่แท้จริงของแต่ละชุมชนได้ตรงจุด เช่น หากสถิติชี้ว่าชุมชนใดมีสัดส่วนผู้สูงอายุเพิ่มขึ้นอย่างรวดเร็ว หรือมีปัญหาด้านสาธารณูปโภค/สิ่งแวดล้อม กองยุทธศาสตร์ฯ สามารถบรรจุโครงการพัฒนาที่ตอบโจทย์ลงในแผนพัฒนาท้องถิ่นได้อย่างมีเหตุผลรองรับ</li>
  <li><strong>การประกอบการจัดทำและจัดสรรงบประมาณ:</strong> ช่วยให้ผู้บริหารจัดลำดับความสำคัญของโครงการ (Prioritization) ได้อย่างเป็นธรรมและคุ้มค่า เห็นสัดส่วนการใช้งบประมาณเปรียบเทียบกับจำนวนผู้ได้รับประโยชน์ในแต่ละพื้นที่ ลดความซ้ำซ้อนของการตั้งงบประมาณระหว่างกอง</li>
  <li><strong>การกำหนดและติดตามประเมินผลตัวชี้วัด (KPI):</strong> ข้อมูลสถิติเดิมทำหน้าที่เป็นค่าฐาน (Baseline) เพื่อตั้งเป้าหมายตัวชี้วัด (KPI) ที่วัดผลได้จริง (SMART Goals) และใช้ข้อมูลหลังดำเนินโครงการมาเปรียบเทียบเพื่อประเมินผลสัมฤทธิ์ว่าโครงการช่วยยกระดับคุณภาพชีวิตประชาชนได้ตามเป้าหรือไม่</li>
</ol>
<p><strong>สรุป:</strong> งานสถิติข้อมูลและสารสนเทศจึงไม่ใช่เพียงการเก็บตัวเลขย้อนหลัง แต่เป็นเข็มทิศสำคัญที่ทำให้แผนพัฒนา งบประมาณ และตัวชี้วัดของเทศบาลนครมาบตาพุดเชื่อมโยงกันอย่างมีประสิทธิภาพและตรวจสอบได้</p>`,
    modelAnswerPlain: `เกริ่นนำ: ข้อมูลสถิติประชากร เศรษฐกิจ สังคม เป็นรากฐานของ Data-Driven Governance ในเทศบาลนครมาบตาพุด\n1. แผนพัฒนาท้องถิ่น: วิเคราะห์ปัญหาและแนวโน้มชุมชนได้ตรงจุด (เช่น ผู้สูงอายุ สาธารณูปโภค)\n2. งบประมาณ: จัดลำดับความสำคัญและจัดสรรอย่างคุ้มค่า ลดโครงการซ้ำซ้อน\n3. ตัวชี้วัด (KPI): ใช้เป็นค่าฐาน (Baseline) ตั้งเป้าและประเมินผลสัมฤทธิ์โครงการ\nสรุป: ทำให้แผน งบ และ KPI เชื่อมโยงกันอย่างมีประสิทธิภาพและตรวจสอบได้`,
    proTip: 'การหยิบคำว่า "Baseline (ค่าฐาน)" และ "Data-Driven Governance" มาใช้ในข้อสอบของกองยุทธศาสตร์และงบประมาณ จะแสดงให้เห็นว่าคุณเข้าใจภาษาและมิติการทำงานของกองนี้เป็นอย่างดี'
  },

  {
    id: 21,
    part: 'ส่วนที่ 2',
    category: 'strategy',
    type: 'อัตนัยวิเคราะห์',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'ข้อสอบปลายเปิดยอดฮิต: "หากคุณได้รับคัดเลือกเป็น ผู้ช่วยนักวิชาการคอมพิวเตอร์ สังกัดกองยุทธศาสตร์และงบประมาณ เทศบาลนครมาบตาพุด คุณจะมีแนวทางนำเทคโนโลยีสารสนเทศมาพัฒนางานของเทศบาลอย่างไร?"',
    contextHtml: '<strong>คำแนะนำจากแนวติว:</strong> ฝึกตอบแบบมีโครงสร้าง <em>เกริ่นนำ → แนวทางปฏิบัติเป็นข้อๆ (3–4 ข้อ) → สรุปประโยชน์ต่อหน่วยงานและประชาชน</em> โดยเน้นเรื่องฐานข้อมูลกลาง, Paperless, Open Data / Dashboard และความปลอดภัย PDPA',
    hint: 'วางโครงสร้าง 4 เสาหลัก: (1) จัดทำฐานข้อมูลกลางที่แม่นยำและเป็นมาตรฐาน (2) ลดขั้นตอนเอกสารสู่ Paperless & e-Service (3) สร้าง Executive Dashboard & Open Data เพื่อการตัดสินใจและความโปร่งใส (4) ยกระดับความปลอดภัยไซเบอร์และ PDPA',
    template: `เกริ่นนำ:\nในฐานะผู้ช่วยนักวิชาการคอมพิวเตอร์ สังกัดกองยุทธศาสตร์และงบประมาณ ผม/ดิฉันมุ่งเน้นการนำเทคโนโลยีมาสนับสนุนการบริหารงานบนฐานข้อมูล (Data-Driven) โดยมีแนวทางหลัก 4 ด้าน ดังนี้\n\n1. การจัดทำฐานข้อมูลกลางที่แม่นยำ (Single Source of Truth):\n- ...\n\n2. การลดขั้นตอนเอกสารและบริการดิจิทัล (Paperless & e-Service):\n- ...\n\n3. การจัดทำ Dashboard และข้อมูลเปิดภาครัฐ (Open Data):\n- ...\n\n4. ความมั่นคงปลอดภัยไซเบอร์และการปฏิบัติตามกฎหมาย (Cybersecurity & PDPA):\n- ...\n\nสรุปประโยชน์ต่อหน่วยงานและประชาชน:\n- ...`,
    keywords: [
      { label: 'ฐานข้อมูลกลาง / ลดซ้ำซ้อน', patterns: ['ฐานข้อมูลกลาง', 'ศูนย์กลาง', 'single source', 'ซ้ำซ้อน'] },
      { label: 'ลดเอกสาร / Paperless', patterns: ['paperless', 'ลดกระดาษ', 'ลดขั้นตอน', 'ดิจิทัล'] },
      { label: 'Dashboard / Data Visualization', patterns: ['dashboard', 'power bi', 'looker', 'แดชบอร์ด'] },
      { label: 'Open Data / โปร่งใส', patterns: ['open data', 'ข้อมูลเปิด', 'โปร่งใส'] },
      { label: 'ความปลอดภัย / Backup / PDPA', patterns: ['pdpa', 'ปลอดภัย', 'cia', 'backup', 'สำรองข้อมูล'] },
      { label: 'การตัดสินใจของผู้บริหาร / บริการประชาชน', patterns: ['ผู้บริหาร', 'ตัดสินใจ', 'ประชาชน'] }
    ],
    rubric: [
      { id: 'r1', text: 'โครงสร้างคำตอบชัดเจน อ่านง่าย (มีเกริ่นนำ → แบ่งประเด็นเป็นข้อๆ 1, 2, 3, 4 → สรุปประโยชน์ต่อหน่วยงาน)', points: 2, autoPatterns: ['1.', '2.', '3.', 'สรุป'] },
      { id: 'r2', text: 'แนวทางด้านฐานข้อมูลกลาง (รวบรวมสถิติประชากร/งบประมาณ/แผนให้แม่นยำ ลดข้อมูลซ้ำซ้อนและขัดแย้งระหว่างกอง)', points: 2, autoPatterns: ['ฐานข้อมูล', 'ซ้ำซ้อน'] },
      { id: 'r3', text: 'แนวทางด้านลดขั้นตอนเอกสาร (Paperless / Workflow ออนไลน์ / แพลตฟอร์มรับเรื่องหรือรายงานผลแบบดิจิทัล)', points: 2, autoPatterns: ['paperless', 'ลดขั้นตอน', 'ลดกระดาษ'] },
      { id: 'r4', text: 'แนวทางด้าน Dashboard และ Open Data (ใช้ Power BI / Looker Studio ช่วยผู้บริหารตัดสินใจตาม KPI และเปิดเผยข้อมูลสร้างความโปร่งใส)', points: 2, autoPatterns: ['dashboard', 'open data'] },
      { id: 'r5', text: 'แนวทางด้านความมั่นคงปลอดภัยไซเบอร์ (CIA, 3-2-1 Backup, MFA) และปฏิบัติตาม พ.ร.บ. คอมฯ / PDPA อย่างเคร่งครัด', points: 2, autoPatterns: ['pdpa', 'ปลอดภัย', 'backup'] }
    ],
    modelAnswerHtml: `<p><strong>เกริ่นนำ:</strong> ในฐานะผู้ช่วยนักวิชาการคอมพิวเตอร์ สังกัดกองยุทธศาสตร์และงบประมาณ เทศบาลนครมาบตาพุด จะมุ่งเน้นการนำเทคโนโลยีสารสนเทศมาเปลี่ยนผ่านสู่การบริหารงานด้วยข้อมูล (Data-Driven Municipality) เพื่อสนับสนุนทั้งผู้บริหาร เจ้าหน้าที่ และประชาชน โดยมีแนวทาง 4 ด้าน ดังนี้:</p>
<ol>
  <li><strong>จัดทำฐานข้อมูลกลางที่แม่นยำ (Centralized Database):</strong> บูรณาการข้อมูลสถิติประชากร เศรษฐกิจ สังคม แผนพัฒนา และงบประมาณจากทุกกองให้เป็นมาตรฐานเดียวกัน ลดความซ้ำซ้อนและความคลาดเคลื่อนของตัวเลข เพื่อให้หน่วยงานใช้ข้อมูลชุดเดียวกัน (Single Source of Truth)</li>
  <li><strong>ลดขั้นตอนเอกสารสู่ระบบดิจิทัล (Paperless &amp; Workflow Automation):</strong> นำแบบฟอร์มอิเล็กทรอนิกส์และระบบติดตามงานออนไลน์มาใช้ในการเก็บข้อมูลและรายงานผลโครงการตาม KPI ลดภาระงานเอกสารกระดาษและความล่าช้าในการรวบรวมข้อมูล</li>
  <li><strong>พัฒนา Dashboard และข้อมูลเปิดภาครัฐ (BI &amp; Open Data):</strong> สร้าง Executive Dashboard ด้วย Power BI หรือ Looker Studio เพื่อสรุปผลเบิกจ่ายงบประมาณ ตัวชี้วัด และเรื่องร้องเรียนรายชุมชนให้ผู้บริหารตัดสินใจได้ทันที พร้อมจัดทำชุดข้อมูล Open Data ในรูปแบบ CSV/JSON เพื่อยกระดับความโปร่งใส</li>
  <li><strong>ยกระดับความมั่นคงปลอดภัยและปฏิบัติตามกฎหมาย:</strong> วางมาตรการตามหลัก CIA Triad และ 3-2-1 Backup Rule เก็บ Log ตาม พ.ร.บ. คอมพิวเตอร์ฯ (≥ 90 วัน) และคุ้มครองข้อมูลส่วนบุคคลของประชาชนตาม PDPA (เช่น ทำ Anonymization ก่อนเผยแพร่)</li>
</ol>
<p><strong>สรุปประโยชน์ต่อหน่วยงาน:</strong> แนวทางดังกล่าวจะช่วยลดต้นทุนและเวลาการทำงานของเจ้าหน้าที่ เพิ่มความแม่นยำในการวางแผนและจัดสรรงบประมาณ เสริมสร้างความเชื่อมั่นด้านความโปร่งใส และยกระดับคุณภาพการให้บริการประชาชนในเขตเทศบาลนครมาบตาพุดอย่างยั่งยืน</p>`,
    modelAnswerPlain: `เกริ่นนำ: มุ่งสู่ Data-Driven Municipality สนับสนุนกองยุทธศาสตร์และงบประมาณ 4 ด้าน:\n1. ฐานข้อมูลกลาง (Single Source of Truth): บูรณาการสถิติทุกกองให้แม่นยำ ลดซ้ำซ้อน\n2. Paperless & Digital Workflow: ลดงานเอกสาร ใช้ฟอร์มและระบบติดตาม KPI ออนไลน์\n3. Dashboard & Open Data: ใช้ Power BI/Looker Studio ช่วยผู้บริหารตัดสินใจ และเปิดข้อมูล CSV/JSON เพื่อความโปร่งใส\n4. Cybersecurity & PDPA: ใช้หลัก CIA, 3-2-1 Backup, เก็บ Log >= 90 วัน และคุ้มครองข้อมูลตาม PDPA\nสรุป: ลดเวลา/ต้นทุน เพิ่มความแม่นยำในการจัดสรรงบ และสร้างความโปร่งใสต่อประชาชน`,
    proTip: 'ข้อสอบปลายเปิดลักษณะนี้มักมีคะแนนสูง (15-20 คะแนน) การแบ่งหัวข้อชัดเจน 4 ประเด็น + มีเกริ่นนำและสรุป จะช่วยให้กรรมการให้คะแนนได้ง่ายและครบทุกมิติ'
  },

  {
    id: 22,
    part: 'ส่วนที่ 2',
    category: 'strategy',
    type: 'กรณีศึกษา',
    difficulty: 'ออกสอบบ่อย / วิเคราะห์',
    isCodeDefault: false,
    points: 10,
    title: 'กรณีศึกษาเชิงบูรณาการ: พบว่าข้อมูลสถิติจากแต่ละกองในเทศบาลถูกเก็บแยกกันในไฟล์ Excel ส่งต่อกันทางแชต ทำให้ตัวเลขไม่ตรงกัน ไฟล์สูญหายเมื่อคอมพิวเตอร์เสีย และเสี่ยงข้อมูลส่วนบุคคลประชาชนรั่วไหล คุณจะออกแบบแนวทางแก้ไขอย่างเป็นระบบอย่างไร?',
    contextHtml: '<strong>โจทย์ท้าทาย:</strong> ข้อนี้บูรณาการทั้งส่วนที่ 1 และส่วนที่ 2 (Database + Security/Backup + PDPA/พ.ร.บ.คอมฯ + Dashboard)',
    hint: 'แก้ให้ครบทั้ง 4 ปัญหาที่โจทย์ทิ้งปมไว้: (1) ตัวเลขไม่ตรงกัน → ฐานข้อมูลกลาง + Normalization/Standard (2) ส่งทางแชต/รั่วไหล → ยกเลิกส่งแชตส่วนตัว ใช้ระบบที่มีสิทธิ์เข้าถึง (RBAC)/MFA/PDPA (3) คอมเสียไฟล์หาย → 3-2-1 Backup (4) นำไปใช้งานต่อ → Dashboard + Log ตรวจสอบ',
    template: `แนวทางแก้ไขปัญหาอย่างเป็นระบบ (ครอบคลุม 4 มิติ):\n\n1. แก้ปัญหาข้อมูลซ้ำซ้อนและตัวเลขไม่ตรงกัน (ด้านฐานข้อมูล):\n- ...\n\n2. แก้ปัญหาไฟล์สูญหายเมื่อเครื่องเสีย (ด้านการสำรองข้อมูล):\n- ...\n\n3. แก้ปัญหาความเสี่ยงข้อมูลรั่วไหลจากการส่งทางแชต (ด้านความปลอดภัยและ PDPA):\n- ...\n\n4. การนำข้อมูลไปใช้ประโยชน์และการกำกับติดตาม (Dashboard & Log):\n- ...`,
    keywords: [
      { label: 'ฐานข้อมูลกลาง / Normalization / มาตรฐานข้อมูล', patterns: ['ฐานข้อมูลกลาง', 'normalization', 'มาตรฐาน', 'api', 'single source'] },
      { label: '3-2-1 Backup / Cloud / Server กลาง', patterns: ['3-2-1', 'backup', 'สำรองข้อมูล', 'เซิร์ฟเวอร์'] },
      { label: 'RBAC / MFA / เข้ารหัส (เลิกส่งผ่านแชตส่วนตัว)', patterns: ['rbac', 'สิทธิ์', 'mfa', 'เข้ารหัส', 'แชต'] },
      { label: 'PDPA (คุ้มครองข้อมูล/Consent/Anonymization)', patterns: ['pdpa', 'ส่วนบุคคล', 'anonym', 'dpo'] },
      { label: 'Log File (ตรวจสอบย้อนหลัง ≥ 90 วัน) & Dashboard', patterns: ['log', '90', 'dashboard', 'power bi', 'looker'] }
    ],
    rubric: [
      { id: 'r1', text: 'แก้ปัญหาตัวเลขไม่ตรงกัน: ออกแบบฐานข้อมูลกลาง (Normalized) กำหนด Data Standard/Template เดียวกัน และให้แต่ละกองบันทึกผ่านระบบกลางแทนไฟล์แยก', points: 2.5, autoPatterns: ['ฐานข้อมูล', 'มาตรฐาน'] },
      { id: 'r2', text: 'แก้ปัญหาไฟล์สูญหาย: ย้ายข้อมูลขึ้น Server/Cloud กลาง และวางแผนสำรองข้อมูลอัตโนมัติตามหลัก 3-2-1 Backup Rule', points: 2.5, autoPatterns: ['backup', 'สำรอง'] },
      { id: 'r3', text: 'แก้ปัญหาข้อมูลรั่วไหล: ยกเลิกการส่งข้อมูลประชาชนผ่านแอปแชตส่วนตัว, กำหนดสิทธิ์เข้าถึง (RBAC) + MFA + เข้ารหัส และปฏิบัติตาม PDPA (เช่น แยก PII / ทำ Anonymization)', points: 2.5, autoPatterns: ['สิทธิ์', 'pdpa', 'แชต'] },
      { id: 'r4', text: 'ยกระดับการตรวจสอบและใช้งาน: เก็บ Access/Audit Log ตาม พ.ร.บ. คอมฯ (≥ 90 วัน) และเชื่อมข้อมูลขึ้น Dashboard ให้ผู้บริหารดูได้แบบเรียลไทม์', points: 2.5, autoPatterns: ['log', 'dashboard'] }
    ],
    modelAnswerHtml: `<p>เพื่อแก้ปัญหาทั้งด้านความถูกต้อง ความปลอดภัย และการปฏิบัติตามกฎหมายอย่างยั่งยืน จะดำเนินการเป็น 4 ขั้นตอน ดังนี้:</p>
<ol>
  <li><strong>แก้ปัญหาข้อมูลซ้ำซ้อนและตัวเลขไม่ตรงกัน (Database &amp; Data Governance):</strong>
    <ul>
      <li>จัดทำระบบฐานข้อมูลกลาง (Centralized Database) ที่ออกแบบตามหลัก <strong>Normalization (3NF)</strong> และกำหนดมาตรฐานโครงสร้างข้อมูลกลาง (Data Dictionary) เช่น รหัสชุมชน หมวดหมู่งบประมาณ ให้ทุกกองใช้มาตรฐานเดียวกัน</li>
      <li>เปลี่ยนจากการรวบรวมไฟล์ Excel หลายเวอร์ชัน เป็นการบันทึกและอัปเดตผ่านเว็บแอปพลิเคชันหรือระบบจัดการข้อมูลกลาง</li>
    </ul>
  </li>
  <li><strong>แก้ปัญหาไฟล์สูญหายเมื่อเครื่องเสีย (Availability &amp; Backup):</strong>
    <ul>
      <li>จัดเก็บข้อมูลไว้บนเซิร์ฟเวอร์กลางหรือระบบ Cloud ของหน่วยงานแทนเครื่องคอมพิวเตอร์ส่วนบุคคล</li>
      <li>กำหนดนโยบายสำรองข้อมูลอัตโนมัติตามหลัก <strong>3-2-1 Backup Rule</strong> และทดสอบการกู้คืนข้อมูลเป็นประจำ</li>
    </ul>
  </li>
  <li><strong>แก้ปัญหาความเสี่ยงข้อมูลรั่วไหลจากการส่งทางแชต (Security &amp; PDPA):</strong>
    <ul>
      <li>กำหนดนโยบายห้ามส่งไฟล์ที่มีข้อมูลส่วนบุคคลของประชาชนผ่านแอปแชตส่วนตัว ให้แลกเปลี่ยนผ่านระบบภายในที่มีการเข้ารหัส (HTTPS/Encryption)</li>
      <li>กำหนดสิทธิ์การเข้าถึงตามบทบาทหน้าที่ (RBAC) และบังคับใช้ <strong>MFA</strong> ตามหลัก Confidentiality และปฏิบัติตาม <strong>PDPA</strong> โดยเปิดให้ดูเฉพาะข้อมูลที่จำเป็น (Data Minimization) และทำ Anonymization เมื่อนำไปสรุปสถิติ</li>
    </ul>
  </li>
  <li><strong>การตรวจสอบย้อนหลังและการนำไปใช้ตัดสินใจ (Audit Log &amp; Dashboard):</strong>
    <ul>
      <li>เปิดระบบบันทึก <strong>Audit/Access Log</strong> เพื่อตรวจสอบย้อนหลังได้ว่าใครเข้าดูหรือแก้ไขข้อมูลเมื่อใด และเก็บ Log ไม่น้อยกว่า 90 วันตาม พ.ร.บ. คอมพิวเตอร์ฯ</li>
      <li>เชื่อมฐานข้อมูลกลางเข้ากับ <strong>Dashboard (Power BI / Looker Studio)</strong> เพื่อให้ผู้บริหารและกองยุทธศาสตร์ฯ เห็นตัวเลขที่ตรงกันแบบเรียลไทม์</li>
    </ul>
  </li>
</ol>`,
    modelAnswerPlain: `1. แก้ตัวเลขไม่ตรงกัน: สร้างฐานข้อมูลกลาง (Normalization 3NF) และ Data Standard เดียวกันทุกกอง\n2. แก้ไฟล์หาย: เก็บบน Server/Cloud กลาง + 3-2-1 Backup Rule\n3. แก้ข้อมูลรั่วไหล: ห้ามส่งผ่านแชตส่วนตัว ใช้ระบบเข้ารหัส กำหนดสิทธิ์ RBAC + MFA และทำ Anonymization ตาม PDPA\n4. ตรวจสอบและใช้งาน: เก็บ Log >= 90 วันตาม พ.ร.บ. คอมฯ และเชื่อมขึ้น Dashboard เพื่อการตัดสินใจ`,
    proTip: 'เมื่อเจอข้อสอบกรณีศึกษา ให้ "ขีดเส้นใต้ปัญหาทุกจุดที่โจทย์ระบุ" แล้วเช็คว่าคำตอบของเราแก้ครบทุกปมหรือไม่ ข้อนี้มี 3 ปม (ไม่ตรงกัน / หาย / รั่วไหล) ถ้าตอบครบ + เชื่อมกฎหมาย จะได้คะแนนเต็มทันที!'
  }
];

/* ==========================================================================
   คู่มือสรุปสูตร คำสั่ง และมาตราสำคัญ (Cheat Sheet Modal)
   ========================================================================== */
window.CHEAT_SHEETS = [
  {
    id: 'sql-excel',
    title: 'SQL & Excel',
    cards: [
      {
        heading: 'โครงสร้างคำสั่ง SQL ที่ออกสอบบ่อย',
        html: `<pre><code>-- ดึงและสรุปข้อมูลตามลำดับการทำงาน
SELECT col1, COUNT(*), SUM(col2)
FROM table_a a
INNER JOIN table_b b ON a.id = b.a_id   -- หรือ LEFT JOIN
WHERE condition                         -- กรองแถวก่อนจัดกลุ่ม
GROUP BY col1                           -- จัดกลุ่มข้อมูล
HAVING SUM(col2) > 1000000              -- กรองหลังจัดกลุ่ม
ORDER BY SUM(col2) DESC;                -- เรียงมากไปน้อย (ASC น้อยไปมาก)

-- คำสั่ง DML (อย่าลืม WHERE ใน UPDATE/DELETE!)
INSERT INTO tbl (c1, c2) VALUES ('v1', 10);
UPDATE tbl SET c2 = 20 WHERE id = 1;
DELETE FROM tbl WHERE id = 1;</code></pre>`
      },
      {
        heading: 'Normalization (1NF → 2NF → 3NF) & Keys',
        html: `<ul>
          <li><strong>Primary Key (PK):</strong> ห้ามซ้ำ (Unique) และห้ามเป็นค่าว่าง (NOT NULL)</li>
          <li><strong>Foreign Key (FK):</strong> อ้างอิงไปยัง PK อีกตารางเพื่อรักษาความถูกต้องของความสัมพันธ์</li>
          <li><strong>1NF:</strong> ทุกเซลล์เก็บค่าเดี่ยว (Atomic Value) ไม่มีค่าซ้ำในช่องเดียว</li>
          <li><strong>2NF:</strong> ผ่าน 1NF + ไม่มี Partial Dependency (คอลัมน์ต้องขึ้นกับ PK ทั้งหมด)</li>
          <li><strong>3NF:</strong> ผ่าน 2NF + ไม่มี Transitive Dependency (คอลัมน์ที่ไม่ใช่คีย์ไม่ขึ้นต่อกันเอง)</li>
        </ul>`
      },
      {
        heading: 'สูตร Excel สำหรับงานสถิติและงบประมาณ',
        html: `<ul>
          <li><code>=XLOOKUP(ค่าค้นหา, ช่วงค้นหา, ช่วงผลลัพธ์, "ไม่พบ")</code> — ดีกว่า VLOOKUP ค้นได้ทุกทิศทาง</li>
          <li><code>=VLOOKUP(ค่าค้นหา, ตาราง, ลำดับคอลัมน์, FALSE)</code> — ใส่ FALSE/0 เพื่อตรงตัว</li>
          <li><code>=INDEX(ช่วงผลลัพธ์, MATCH(ค่าค้นหา, ช่วงค้นหา, 0))</code> — ยืดหยุ่น ไม่พังเมื่อแทรกคอลัมน์</li>
          <li><code>=SUMIFS(ช่วงผลรวม, ช่วงเงื่อนไข1, เงื่อนไข1, ช่วงเงื่อนไข2, เงื่อนไข2)</code></li>
          <li><code>=COUNTIFS(ช่วงเงื่อนไข1, เงื่อนไข1, ช่วงเงื่อนไข2, เงื่อนไข2)</code></li>
          <li><strong>Pivot Table:</strong> สรุปสถิติหลายมิติแบบลากวาง เหมาะกับรายงานผู้บริหาร</li>
        </ul>`
      }
    ]
  },
  {
    id: 'net-cyber',
    title: 'เครือข่าย & ไซเบอร์',
    cards: [
      {
        heading: 'OSI Model 7 Layer (จำง่าย: Please Do Not Throw Sausage Pizza Away)',
        html: `<ul>
          <li><strong>7. Application:</strong> HTTP/HTTPS, DNS, SMTP, FTP (ใกล้ผู้ใช้ที่สุด)</li>
          <li><strong>6. Presentation:</strong> แปลงรูปแบบข้อมูล, บีบอัด, เข้ารหัส (SSL/TLS)</li>
          <li><strong>5. Session:</strong> สร้าง ควบคุม และปิดการเชื่อมต่อ (Session)</li>
          <li><strong>4. Transport:</strong> Segment | <strong>TCP</strong> (เน้นถูกต้อง), <strong>UDP</strong> (เน้นเร็ว) | Port</li>
          <li><strong>3. Network:</strong> Packet | <strong>IP Address</strong>, Routing | อุปกรณ์: <strong>Router</strong></li>
          <li><strong>2. Data Link:</strong> Frame | <strong>MAC Address</strong> | อุปกรณ์: <strong>Switch</strong></li>
          <li><strong>1. Physical:</strong> Bit (0/1) | สาย UTP/Fiber, สัญญาณไฟฟ้า/แสง | Hub</li>
        </ul>`
      },
      {
        heading: 'คำสั่งตรวจสอบเครือข่าย (CLI Troubleshooting)',
        html: `<ul>
          <li><code>ipconfig /all</code> — ดู IP, Subnet Mask, Gateway, DNS, MAC (ถ้าขึ้น 169.254.x.x แสดงว่ารับ DHCP ไม่ได้)</li>
          <li><code>ping [IP/Domain]</code> — ทดสอบการเชื่อมต่อ (ไล่จาก 127.0.0.1 → Gateway → 8.8.8.8 → ชื่อเว็บ)</li>
          <li><code>nslookup [Domain]</code> — ตรวจสอบการแปลงชื่อโดเมนเป็น IP ของ DNS Server</li>
          <li><code>tracert [IP/Domain]</code> — ไล่ดูเส้นทางแต่ละ Hop ว่าสัญญาณขาดที่จุดใด</li>
        </ul>`
      },
      {
        heading: 'CIA Triad & 3-2-1 Backup Rule & ภัยไซเบอร์',
        html: `<ul>
          <li><strong>CIA Triad:</strong> <strong>C</strong>onfidentiality (ความลับ: RBAC/Encryption/MFA) • <strong>I</strong>ntegrity (ความถูกต้อง: Audit Log/Hash) • <strong>A</strong>vailability (พร้อมใช้งาน: Backup/UPS/Failover)</li>
          <li><strong>3-2-1 Backup:</strong> ข้อมูล <strong>3</strong> ชุด (ต้นฉบับ 1 + สำรอง 2) • สื่อต่างกัน <strong>2</strong> ประเภท • นอกสถานที่ (Off-site) <strong>1</strong> ชุด</li>
          <li><strong>ภัยคุกคาม:</strong> Phishing (หลอกเอาข้อมูล) • Ransomware (เข้ารหัสเรียกค่าไถ่) • SQL Injection (กันด้วย Prepared Statements) • DDoS (ยิงทราฟฟิกให้ล่ม)</li>
        </ul>`
      }
    ]
  },
  {
    id: 'laws',
    title: 'พ.ร.บ. คอมฯ / PDPA / รัฐบาลดิจิทัล',
    cards: [
      {
        heading: 'พ.ร.บ. คอมพิวเตอร์ฯ พ.ศ. 2550 (แก้ไข พ.ศ. 2560)',
        html: `<ul>
          <li><strong>เข้าถึงโดยมิชอบ (ม.5–ม.8):</strong> แอบเข้าถึงระบบ/ข้อมูลที่มีมาตรการป้องกันโดยไม่มีสิทธิ์</li>
          <li><strong>มาตรา 14:</strong> นำเข้าข้อมูลปลอม/บิดเบือน/อันเป็นเท็จกระทบประชาชน ความมั่นคง หรือบริการสาธารณะ รวมถึงข้อมูลลามกและส่งต่อข้อมูลที่รู้ว่าเป็นเท็จ</li>
          <li><strong>การเก็บ Log File (มาตรา 26):</strong> ผู้ให้บริการต้องเก็บข้อมูลจราจรทางคอมพิวเตอร์ <strong>ไม่น้อยกว่า 90 วัน</strong> และกรณีจำเป็นพนักงานเจ้าหน้าที่สั่งเก็บเฉพาะรายได้ <strong>ไม่เกิน 2 ปี</strong></li>
        </ul>`
      },
      {
        heading: 'พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)',
        html: `<ul>
          <li><strong>Data Controller:</strong> ผู้มีอำนาจตัดสินใจเก็บ/ใช้/เปิดเผยข้อมูล (คือ เทศบาลฯ)</li>
          <li><strong>Data Processor:</strong> ผู้ดำเนินการตามคำสั่ง Controller (เช่น บริษัทพัฒนาซอฟต์แวร์/Cloud)</li>
          <li><strong>DPO:</strong> เจ้าหน้าที่คุ้มครองข้อมูล ให้คำแนะนำ ตรวจสอบ และประสานงาน สคส. (หน่วยงานรัฐต้องแต่งตั้ง)</li>
          <li><strong>Consent:</strong> ชัดแจ้ง แจ้งวัตถุประสงค์ ภาษาเข้าใจง่าย สมัครใจ ถอนคืนได้ทุกเมื่อ</li>
          <li><strong>Sensitive Data (ม.26):</strong> เชื้อชาติ ศาสนา ประวัติสุขภาพ ความพิการ พันธุกรรม ชีวภาพ อาชญากรรม (ต้องขอ Explicit Consent เว้นแต่เข้าข้อยกเว้นกฎหมาย)</li>
        </ul>`
      },
      {
        heading: 'พ.ร.บ. บริหารงานและให้บริการภาครัฐผ่านระบบดิจิทัล พ.ศ. 2562',
        html: `<ul>
          <li><strong>Open Data:</strong> เปิดเผยข้อมูลสาธารณะที่ไม่ละเมิด PDPA ฟรี ในรูปแบบที่เครื่องอ่านได้ (<strong>Machine-Readable</strong> เช่น CSV, JSON, API) เพื่อความโปร่งใส</li>
          <li><strong>e-Government:</strong> เชื่อมโยงข้อมูลระหว่างหน่วยงาน ลดสำเนาเอกสารซ้ำซ้อน (Paperless) และให้บริการประชาชนผ่านออนไลน์</li>
        </ul>`
      }
    ]
  },
  {
    id: 'tips',
    title: 'สูตรเขียนตอบอัตนัย',
    cards: [
      {
        heading: 'โครงสร้างตอบอัตนัยให้ได้คะแนนเต็ม (3 ขั้นตอน)',
        html: `<ol>
          <li><strong>เกริ่นนำ (1–2 บรรทัด):</strong> นิยามสั้นๆ หรือเชื่อมโยงความสำคัญกับภารกิจเทศบาลนครมาบตาพุด</li>
          <li><strong>เนื้อหาหลัก (แบ่งเป็นข้อ 1, 2, 3 ชัดเจน):</strong> ขีดเส้นใต้/ใส่หัวข้อย่อย ใส่คำศัพท์เทคนิค (เช่น CIA, 3-2-1, RBAC, Normalization, Machine-Readable) คู่กับคำอธิบายภาษาไทยและตัวอย่างจริง</li>
          <li><strong>สรุปประโยชน์ต่อหน่วยงาน (1–2 บรรทัด):</strong> จบด้วยผลลัพธ์ต่อ <em>กองยุทธศาสตร์และงบประมาณ</em> (ฐานข้อมูลกลางแม่นยำ, ลดกระดาษ Paperless, ทำ Dashboard/Open Data ช่วยผู้บริหารตัดสินใจตาม KPI)</li>
        </ol>`
      },
      {
        heading: 'คำศัพท์เรียกคะแนน (Power Keywords) ประจำตำแหน่ง',
        html: `<ul>
          <li><strong>งานข้อมูล:</strong> Single Source of Truth, Data-Driven Decision, Executive Dashboard, KPI Card, Drill-down, Normalization (3NF)</li>
          <li><strong>งานระบบและบริการ:</strong> Paperless, e-Service, REST API / JSON, Machine-Readable Open Data, UAT</li>
          <li><strong>งานความปลอดภัยและกฎหมาย:</strong> CIA Triad, Least Privilege / RBAC, MFA, 3-2-1 Backup (Offline), Prepared Statements, Audit Log ≥ 90 วัน, Data Minimization, Anonymization</li>
        </ul>`
      }
    ]
  }
];
