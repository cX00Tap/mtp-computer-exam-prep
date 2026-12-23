/* ==========================================================================
   Mini SQL Engine & Simulated Map Ta Phut Municipality Database
   100% Client-side / Offline-ready for Written Exam SQL Practice
   Supports: SELECT, DISTINCT, WHERE, AND/OR/NOT, LIKE, IN, BETWEEN, IS NULL,
             INNER/LEFT/RIGHT JOIN, GROUP BY, HAVING, ORDER BY, LIMIT,
             Aggregates (COUNT, SUM, AVG, MIN, MAX),
             INSERT, UPDATE, DELETE, CREATE TABLE, DROP TABLE, SHOW TABLES, DESC
   ========================================================================== */
(function (global) {
  'use strict';

  // -------------------- Seed Database (เทศบาลนครมาบตาพุด) --------------------
  function createInitialDatabase() {
    return {
      communities: {
        columns: [
          { name: 'community_id', type: 'INT', key: 'PK' },
          { name: 'community_name', type: 'VARCHAR(100)' },
          { name: 'subdistrict', type: 'VARCHAR(50)' },
          { name: 'leader_name', type: 'VARCHAR(100)' }
        ],
        rows: [
          { community_id: 1, community_name: 'ชุมชนตลาดมาบตาพุด', subdistrict: 'มาบตาพุด', leader_name: 'นายสมชาย ใจดี' },
          { community_id: 2, community_name: 'ชุมชนตากวน-อ่าวประดู่', subdistrict: 'มาบตาพุด', leader_name: 'นางมาลี รักษ์ถิ่น' },
          { community_id: 3, community_name: 'ชุมชนห้วยโป่งใน', subdistrict: 'ห้วยโป่ง', leader_name: 'นายประเสริฐ สุขสันต์' },
          { community_id: 4, community_name: 'ชุมชนหนองแฟบ', subdistrict: 'มาบตาพุด', leader_name: 'นายวิชัย พัฒนา' },
          { community_id: 5, community_name: 'ชุมชนกรอกยายชา', subdistrict: 'เนินพระ', leader_name: 'นางสุดา ศรีสุข' },
          { community_id: 6, community_name: 'ชุมชนวัดโสภณ', subdistrict: 'มาบตาพุด', leader_name: 'นายจำรัส มั่นคง' }
        ]
      },

      citizens: {
        columns: [
          { name: 'citizen_id', type: 'INT', key: 'PK' },
          { name: 'full_name', type: 'VARCHAR(100)' },
          { name: 'subdistrict', type: 'VARCHAR(50)' },
          { name: 'community_id', type: 'INT', key: 'FK' },
          { name: 'age', type: 'INT' },
          { name: 'registered_at', type: 'DATE' }
        ],
        rows: [
          { citizen_id: 1001, full_name: 'นายสมศักดิ์ มีสุข', subdistrict: 'มาบตาพุด', community_id: 1, age: 65, registered_at: '2020-01-15' },
          { citizen_id: 1002, full_name: 'นางสมศรี ใจงาม', subdistrict: 'มาบตาพุด', community_id: 1, age: 60, registered_at: '2021-03-10' },
          { citizen_id: 1003, full_name: 'นายธนากร รุ่งเรือง', subdistrict: 'มาบตาพุด', community_id: 2, age: 34, registered_at: '2022-05-20' },
          { citizen_id: 1004, full_name: 'นางประนอม แสงทอง', subdistrict: 'มาบตาพุด', community_id: 2, age: 72, registered_at: '2019-11-02' },
          { citizen_id: 1005, full_name: 'นายกิตติพงษ์ ชัยชนะ', subdistrict: 'ห้วยโป่ง', community_id: 3, age: 68, registered_at: '2020-07-18' },
          { citizen_id: 1006, full_name: 'น.ส.ปิยะนุช วงศ์สว่าง', subdistrict: 'ห้วยโป่ง', community_id: 3, age: 29, registered_at: '2023-02-14' },
          { citizen_id: 1007, full_name: 'นายบุญมี ศรีวิไล', subdistrict: 'มาบตาพุด', community_id: 4, age: 61, registered_at: '2018-09-05' },
          { citizen_id: 1008, full_name: 'นางอรทัย ดีพร้อม', subdistrict: 'เนินพระ', community_id: 5, age: 58, registered_at: '2021-08-22' },
          { citizen_id: 1009, full_name: 'นายสุรชัย ทองแท้', subdistrict: 'เนินพระ', community_id: 5, age: 64, registered_at: '2020-04-30' },
          { citizen_id: 1010, full_name: 'น.ส.กัญญา เพชรดี', subdistrict: 'มาบตาพุด', community_id: 4, age: 45, registered_at: '2022-10-11' },
          { citizen_id: 1011, full_name: 'นายอำนาจ เจริญยิ่ง', subdistrict: 'มาบตาพุด', community_id: 6, age: 77, registered_at: '2017-06-01' },
          { citizen_id: 1012, full_name: 'นางวันดี สุขใจ', subdistrict: 'ห้วยโป่ง', community_id: 3, age: 52, registered_at: '2023-01-19' }
        ]
      },

      projects: {
        columns: [
          { name: 'project_id', type: 'INT', key: 'PK' },
          { name: 'community_id', type: 'INT', key: 'FK' },
          { name: 'project_name', type: 'VARCHAR(150)' },
          { name: 'fiscal_year', type: 'INT' },
          { name: 'budget', type: 'DECIMAL' }
        ],
        rows: [
          { project_id: 1, community_id: 1, project_name: 'ปรับปรุงระบบระบายน้ำสายหลัก', fiscal_year: 2569, budget: 1450000 },
          { project_id: 2, community_id: 1, project_name: 'ติดตั้งกล้อง CCTV เพิ่มความปลอดภัย', fiscal_year: 2569, budget: 650000 },
          { project_id: 3, community_id: 2, project_name: 'ซ่อมแซมถนนและไฟฟ้าส่องสว่าง LED', fiscal_year: 2569, budget: 1200000 },
          { project_id: 4, community_id: 3, project_name: 'ศูนย์บริการดูแลผู้สูงอายุชุมชน', fiscal_year: 2569, budget: 850000 },
          { project_id: 5, community_id: 3, project_name: 'ปรับปรุงลานกีฬาอเนกประสงค์', fiscal_year: 2569, budget: 500000 },
          { project_id: 6, community_id: 4, project_name: 'โครงการตรวจวัดคุณภาพอากาศชุมชน', fiscal_year: 2569, budget: 780000 },
          { project_id: 7, community_id: 5, project_name: 'ขยายเขตประปาชุมชนกรอกยายชา', fiscal_year: 2569, budget: 920000 },
          { project_id: 8, community_id: 2, project_name: 'จัดซื้อถังขยะคัดแยกประเภท', fiscal_year: 2568, budget: 320000 },
          { project_id: 9, community_id: 1, project_name: 'อบรมทักษะดิจิทัลสำหรับเยาวชน', fiscal_year: 2568, budget: 250000 }
          // สังเกต: community_id = 6 (ชุมชนวัดโสภณ) ไม่มีโครงการ เพื่อให้เห็นความต่างระหว่าง INNER JOIN และ LEFT JOIN!
        ]
      },

      complaints: {
        columns: [
          { name: 'complaint_id', type: 'INT', key: 'PK' },
          { name: 'topic', type: 'VARCHAR(150)' },
          { name: 'subdistrict', type: 'VARCHAR(50)' },
          { name: 'status', type: 'VARCHAR(50)' },
          { name: 'reported_date', type: 'DATE' }
        ],
        rows: [
          { complaint_id: 101, topic: 'ไฟฟ้าส่องสว่างซอย 3 ดับ', subdistrict: 'มาบตาพุด', status: 'ดำเนินการแล้วเสร็จ', reported_date: '2026-10-05' },
          { complaint_id: 102, topic: 'ท่อระบายน้ำอุดตันหน้าตลาด', subdistrict: 'มาบตาพุด', status: 'กำลังดำเนินการ', reported_date: '2026-10-12' },
          { complaint_id: 103, topic: 'ถนนเป็นหลุมบ่อบริเวณทางเข้าชุมชน', subdistrict: 'ห้วยโป่ง', status: 'รอดำเนินการ', reported_date: '2026-10-18' },
          { complaint_id: 104, topic: 'กลิ่นสารเคมีในช่วงเช้า', subdistrict: 'มาบตาพุด', status: 'กำลังดำเนินการ', reported_date: '2026-10-20' },
          { complaint_id: 105, topic: 'ขอเพิ่มจุดเก็บขยะมูลฝอย', subdistrict: 'เนินพระ', status: 'รอดำเนินการ', reported_date: '2026-11-02' },
          { complaint_id: 106, topic: 'กิ่งไม้พาดสายไฟฟ้าใกล้โรงเรียน', subdistrict: 'ห้วยโป่ง', status: 'ดำเนินการแล้วเสร็จ', reported_date: '2026-11-08' }
        ]
      }
    };
  }

  // -------------------- Tokenizer --------------------
  const KEYWORDS = new Set([
    'SELECT', 'DISTINCT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT',
    'AS', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'OUTER', 'ON',
    'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'LIMIT', 'OFFSET',
    'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
    'CREATE', 'TABLE', 'DROP', 'IF', 'EXISTS', 'SHOW', 'TABLES', 'DESCRIBE',
    'LIKE', 'IN', 'BETWEEN', 'IS', 'NULL', 'TRUE', 'FALSE',
    'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES'
  ]);

  function tokenize(rawSql) {
    // Normalize iPadOS / iOS smart punctuation so curly quotes never break SQL
    const sql = String(rawSql || '')
      .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
      .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
      .replace(/[\u2013\u2014]/g, '-');
    const tokens = [];
    let i = 0;
    const n = sql.length;

    while (i < n) {
      const ch = sql[i];

      // Whitespace
      if (/\s/.test(ch)) {
        i++;
        continue;
      }

      // Single-line comment --
      if (ch === '-' && sql[i + 1] === '-') {
        while (i < n && sql[i] !== '\n') i++;
        continue;
      }

      // Multi-line comment /* ... */
      if (ch === '/' && sql[i + 1] === '*') {
        i += 2;
        while (i < n && !(sql[i] === '*' && sql[i + 1] === '/')) i++;
        i += 2;
        continue;
      }

      // String literal ('...' or "...")
      if (ch === "'" || ch === '"') {
        const quote = ch;
        i++;
        let val = '';
        while (i < n) {
          if (sql[i] === quote) {
            if (sql[i + 1] === quote) {
              val += quote;
              i += 2;
            } else {
              i++;
              break;
            }
          } else {
            val += sql[i++];
          }
        }
        tokens.push({ type: 'STRING', value: val });
        continue;
      }

      // Backtick identifier
      if (ch === '`') {
        i++;
        let val = '';
        while (i < n && sql[i] !== '`') val += sql[i++];
        i++;
        tokens.push({ type: 'IDENT', value: val });
        continue;
      }

      // Numbers
      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(sql[i + 1] || ''))) {
        let num = '';
        while (i < n && /[0-9.]/.test(sql[i])) num += sql[i++];
        tokens.push({ type: 'NUMBER', value: parseFloat(num) });
        continue;
      }

      // Two-char operators
      const two = sql.slice(i, i + 2);
      if (two === '>=' || two === '<=' || two === '!=' || two === '<>') {
        tokens.push({ type: 'OP', value: two === '<>' ? '!=' : two });
        i += 2;
        continue;
      }

      // Single-char punctuation / operators
      if ('=<>+-*/(),.;'.includes(ch)) {
        const type = '=<>+-*/'.includes(ch) ? 'OP' : 'PUNCT';
        tokens.push({ type, value: ch });
        i++;
        continue;
      }

      // Identifiers & Keywords (support Unicode/Thai letters too)
      if (/[^\s=<>+\-*/(),.;'"`]/.test(ch)) {
        let word = '';
        while (i < n && /[^\s=<>+\-*/(),.;'"`]/.test(sql[i])) {
          word += sql[i++];
        }
        const upper = word.toUpperCase();
        if (KEYWORDS.has(upper)) {
          tokens.push({ type: 'KEYWORD', value: upper, raw: word });
        } else {
          tokens.push({ type: 'IDENT', value: word });
        }
        continue;
      }

      throw new Error(`พบอักขระที่ไม่รองรับ: "${ch}"`);
    }

    return tokens;
  }

  // Split tokens by top-level semicolon
  function splitStatements(tokens) {
    const stmts = [];
    let current = [];
    tokens.forEach((t) => {
      if (t.type === 'PUNCT' && t.value === ';') {
        if (current.length) stmts.push(current);
        current = [];
      } else {
        current.push(t);
      }
    });
    if (current.length) stmts.push(current);
    return stmts;
  }

  // -------------------- Parser --------------------
  class Parser {
    constructor(tokens) {
      this.tokens = tokens;
      this.pos = 0;
    }

    peek(offset = 0) {
      return this.tokens[this.pos + offset] || null;
    }

    eof() {
      return this.pos >= this.tokens.length;
    }

    consume() {
      return this.tokens[this.pos++];
    }

    matchKeyword(kw) {
      const t = this.peek();
      if (t && t.type === 'KEYWORD' && t.value === kw) {
        this.pos++;
        return true;
      }
      return false;
    }

    expectKeyword(kw) {
      if (!this.matchKeyword(kw)) {
        const t = this.peek();
        throw new Error(`คาดหวังคำสั่ง "${kw}" แต่พบ "${t ? t.value : 'จุดสิ้นสุดคำสั่ง'}"`);
      }
    }

    matchPunct(p) {
      const t = this.peek();
      if (t && t.type === 'PUNCT' && t.value === p) {
        this.pos++;
        return true;
      }
      return false;
    }

    expectPunct(p) {
      if (!this.matchPunct(p)) {
        const t = this.peek();
        throw new Error(`คาดหวังเครื่องหมาย "${p}" แต่พบ "${t ? t.value : 'จุดสิ้นสุดคำสั่ง'}"`);
      }
    }

    parseIdent() {
      const t = this.peek();
      if (t && (t.type === 'IDENT' || t.type === 'KEYWORD')) {
        this.pos++;
        return t.raw || t.value;
      }
      throw new Error(`คาดหวังชื่อตารางหรือคอลัมน์ แต่พบ "${t ? t.value : 'จุดสิ้นสุดคำสั่ง'}"`);
    }

    parseStatement() {
      const t = this.peek();
      if (!t) throw new Error('ไม่มีคำสั่ง SQL');

      if (t.type === 'KEYWORD') {
        if (t.value === 'SELECT') return this.parseSelect();
        if (t.value === 'INSERT') return this.parseInsert();
        if (t.value === 'UPDATE') return this.parseUpdate();
        if (t.value === 'DELETE') return this.parseDelete();
        if (t.value === 'SHOW') return this.parseShow();
        if (t.value === 'DESCRIBE' || t.value === 'DESC') return this.parseDescribe();
        if (t.value === 'CREATE') return this.parseCreate();
        if (t.value === 'DROP') return this.parseDrop();
      }
      throw new Error(`ไม่รองรับคำสั่งเริ่มต้นด้วย "${t.value}" (รองรับ SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, DROP TABLE, SHOW TABLES, DESCRIBE)`);
    }

    // SHOW TABLES
    parseShow() {
      this.expectKeyword('SHOW');
      this.expectKeyword('TABLES');
      return { type: 'SHOW_TABLES' };
    }

    // DESCRIBE / DESC table
    parseDescribe() {
      this.consume(); // DESCRIBE or DESC
      const table = this.parseIdent();
      return { type: 'DESCRIBE', table };
    }

    // DROP TABLE [IF EXISTS] name
    parseDrop() {
      this.expectKeyword('DROP');
      this.expectKeyword('TABLE');
      let ifExists = false;
      if (this.matchKeyword('IF')) {
        this.expectKeyword('EXISTS');
        ifExists = true;
      }
      const table = this.parseIdent();
      return { type: 'DROP_TABLE', table, ifExists };
    }

    // CREATE TABLE name (col type [PRIMARY KEY], ...)
    parseCreate() {
      this.expectKeyword('CREATE');
      this.expectKeyword('TABLE');
      const table = this.parseIdent();
      this.expectPunct('(');
      const columns = [];
      while (!this.eof() && !(this.peek().type === 'PUNCT' && this.peek().value === ')')) {
        const colName = this.parseIdent();
        let colType = 'TEXT';
        let key = undefined;
        // Read type & optional constraints until ',' or ')'
        const typeParts = [];
        let depth = 0;
        while (!this.eof()) {
          const tok = this.peek();
          if (depth === 0 && tok.type === 'PUNCT' && (tok.value === ',' || tok.value === ')')) break;
          if (tok.type === 'PUNCT' && tok.value === '(') depth++;
          if (tok.type === 'PUNCT' && tok.value === ')') depth--;
          if (tok.type === 'KEYWORD' && tok.value === 'PRIMARY') {
            this.consume();
            this.matchKeyword('KEY');
            key = 'PK';
            continue;
          }
          if (tok.type === 'KEYWORD' && tok.value === 'NOT') {
            this.consume();
            this.matchKeyword('NULL');
            continue;
          }
          typeParts.push(this.consume().value);
        }
        if (typeParts.length) colType = typeParts.join('');
        columns.push({ name: colName, type: colType, key });
        if (!this.matchPunct(',')) break;
      }
      this.expectPunct(')');
      return { type: 'CREATE_TABLE', table, columns };
    }

    // SELECT
    parseSelect() {
      this.expectKeyword('SELECT');
      const distinct = this.matchKeyword('DISTINCT');

      const columns = [];
      do {
        if (this.peek() && this.peek().type === 'OP' && this.peek().value === '*') {
          this.consume();
          columns.push({ expr: { type: 'STAR' }, alias: null });
        } else {
          // Check table.*
          if (
            this.peek() &&
            (this.peek().type === 'IDENT' || this.peek().type === 'KEYWORD') &&
            this.peek(1) && this.peek(1).type === 'PUNCT' && this.peek(1).value === '.' &&
            this.peek(2) && this.peek(2).type === 'OP' && this.peek(2).value === '*'
          ) {
            const tbl = this.consume().value;
            this.consume(); // .
            this.consume(); // *
            columns.push({ expr: { type: 'STAR', table: tbl }, alias: null });
          } else {
            const expr = this.parseExpr();
            let alias = null;
            if (this.matchKeyword('AS')) {
              alias = this.parseIdent();
            } else if (
              this.peek() &&
              this.peek().type === 'IDENT'
            ) {
              alias = this.consume().value;
            }
            columns.push({ expr, alias });
          }
        }
      } while (this.matchPunct(','));

      let from = null;
      const joins = [];

      if (this.matchKeyword('FROM')) {
        const tableName = this.parseIdent();
        let alias = null;
        if (this.matchKeyword('AS')) {
          alias = this.parseIdent();
        } else if (this.peek() && this.peek().type === 'IDENT') {
          alias = this.consume().value;
        }
        from = { table: tableName, alias: alias || tableName };

        // Parse JOINs
        while (!this.eof()) {
          let joinType = null;
          if (this.matchKeyword('INNER')) {
            this.expectKeyword('JOIN');
            joinType = 'INNER';
          } else if (this.matchKeyword('LEFT')) {
            this.matchKeyword('OUTER');
            this.expectKeyword('JOIN');
            joinType = 'LEFT';
          } else if (this.matchKeyword('RIGHT')) {
            this.matchKeyword('OUTER');
            this.expectKeyword('JOIN');
            joinType = 'RIGHT';
          } else if (this.matchKeyword('JOIN')) {
            joinType = 'INNER';
          } else {
            break;
          }

          const jTable = this.parseIdent();
          let jAlias = null;
          if (this.matchKeyword('AS')) {
            jAlias = this.parseIdent();
          } else if (this.peek() && this.peek().type === 'IDENT') {
            jAlias = this.consume().value;
          }
          this.expectKeyword('ON');
          const onExpr = this.parseExpr();
          joins.push({ joinType, table: jTable, alias: jAlias || jTable, on: onExpr });
        }
      }

      let where = null;
      if (this.matchKeyword('WHERE')) {
        where = this.parseExpr();
      }

      let groupBy = null;
      if (this.matchKeyword('GROUP')) {
        this.expectKeyword('BY');
        groupBy = [];
        do {
          groupBy.push(this.parseExpr());
        } while (this.matchPunct(','));
      }

      let having = null;
      if (this.matchKeyword('HAVING')) {
        having = this.parseExpr();
      }

      let orderBy = null;
      if (this.matchKeyword('ORDER')) {
        this.expectKeyword('BY');
        orderBy = [];
        do {
          const expr = this.parseExpr();
          let dir = 'ASC';
          if (this.matchKeyword('DESC')) dir = 'DESC';
          else this.matchKeyword('ASC');
          orderBy.push({ expr, dir });
        } while (this.matchPunct(','));
      }

      let limit = null;
      let offset = 0;
      if (this.matchKeyword('LIMIT')) {
        const limTok = this.consume();
        if (!limTok || limTok.type !== 'NUMBER') throw new Error('LIMIT ต้องตามด้วยตัวเลข');
        limit = Math.floor(limTok.value);
        if (this.matchKeyword('OFFSET')) {
          const offTok = this.consume();
          if (!offTok || offTok.type !== 'NUMBER') throw new Error('OFFSET ต้องตามด้วยตัวเลข');
          offset = Math.floor(offTok.value);
        }
      }

      return { type: 'SELECT', distinct, columns, from, joins, where, groupBy, having, orderBy, limit, offset };
    }

    // INSERT
    parseInsert() {
      this.expectKeyword('INSERT');
      this.expectKeyword('INTO');
      const table = this.parseIdent();
      let columns = null;
      if (this.matchPunct('(')) {
        columns = [];
        do {
          columns.push(this.parseIdent());
        } while (this.matchPunct(','));
        this.expectPunct(')');
      }
      this.expectKeyword('VALUES');
      const rows = [];
      do {
        this.expectPunct('(');
        const vals = [];
        do {
          vals.push(this.parseExpr());
        } while (this.matchPunct(','));
        this.expectPunct(')');
        rows.push(vals);
      } while (this.matchPunct(','));

      return { type: 'INSERT', table, columns, rows };
    }

    // UPDATE
    parseUpdate() {
      this.expectKeyword('UPDATE');
      const table = this.parseIdent();
      this.expectKeyword('SET');
      const assignments = [];
      do {
        const col = this.parseIdent();
        const eq = this.consume();
        if (!eq || eq.type !== 'OP' || eq.value !== '=') {
          throw new Error(`คาดหวังเครื่องหมาย "=" หลังคอลัมน์ ${col}`);
        }
        const value = this.parseExpr();
        assignments.push({ col, value });
      } while (this.matchPunct(','));

      let where = null;
      if (this.matchKeyword('WHERE')) {
        where = this.parseExpr();
      }
      return { type: 'UPDATE', table, assignments, where };
    }

    // DELETE
    parseDelete() {
      this.expectKeyword('DELETE');
      this.expectKeyword('FROM');
      const table = this.parseIdent();
      let where = null;
      if (this.matchKeyword('WHERE')) {
        where = this.parseExpr();
      }
      return { type: 'DELETE', table, where };
    }

    // -------------------- Expression Parser --------------------
    parseExpr() {
      return this.parseOr();
    }

    parseOr() {
      let left = this.parseAnd();
      while (this.matchKeyword('OR')) {
        const right = this.parseAnd();
        left = { type: 'BINARY', op: 'OR', left, right };
      }
      return left;
    }

    parseAnd() {
      let left = this.parseNot();
      while (this.matchKeyword('AND')) {
        const right = this.parseNot();
        left = { type: 'BINARY', op: 'AND', left, right };
      }
      return left;
    }

    parseNot() {
      if (this.matchKeyword('NOT')) {
        return { type: 'UNARY', op: 'NOT', expr: this.parseNot() };
      }
      return this.parseComparison();
    }

    parseComparison() {
      let left = this.parseAdditive();

      // IS [NOT] NULL
      if (this.matchKeyword('IS')) {
        const not = this.matchKeyword('NOT');
        this.expectKeyword('NULL');
        return { type: 'IS_NULL', expr: left, not };
      }

      // [NOT] IN / LIKE / BETWEEN
      let negated = false;
      if (this.peek() && this.peek().type === 'KEYWORD' && this.peek().value === 'NOT') {
        const next = this.peek(1);
        if (next && next.type === 'KEYWORD' && (next.value === 'IN' || next.value === 'LIKE' || next.value === 'BETWEEN')) {
          this.consume();
          negated = true;
        }
      }

      if (this.matchKeyword('IN')) {
        this.expectPunct('(');
        const list = [];
        do {
          list.push(this.parseExpr());
        } while (this.matchPunct(','));
        this.expectPunct(')');
        return { type: 'IN', expr: left, list, not: negated };
      }

      if (this.matchKeyword('LIKE')) {
        const pattern = this.parseAdditive();
        return { type: 'LIKE', expr: left, pattern, not: negated };
      }

      if (this.matchKeyword('BETWEEN')) {
        const low = this.parseAdditive();
        this.expectKeyword('AND');
        const high = this.parseAdditive();
        return { type: 'BETWEEN', expr: left, low, high, not: negated };
      }

      const t = this.peek();
      if (t && t.type === 'OP' && ['=', '!=', '<', '<=', '>', '>='].includes(t.value)) {
        this.consume();
        const right = this.parseAdditive();
        return { type: 'BINARY', op: t.value, left, right };
      }

      return left;
    }

    parseAdditive() {
      let left = this.parseMultiplicative();
      while (this.peek() && this.peek().type === 'OP' && (this.peek().value === '+' || this.peek().value === '-')) {
        const op = this.consume().value;
        const right = this.parseMultiplicative();
        left = { type: 'BINARY', op, left, right };
      }
      return left;
    }

    parseMultiplicative() {
      let left = this.parsePrimary();
      while (this.peek() && this.peek().type === 'OP' && (this.peek().value === '*' || this.peek().value === '/')) {
        const op = this.consume().value;
        const right = this.parsePrimary();
        left = { type: 'BINARY', op, left, right };
      }
      return left;
    }

    parsePrimary() {
      const t = this.peek();
      if (!t) throw new Error('นิพจน์ไม่สมบูรณ์');

      // Unary minus
      if (t.type === 'OP' && t.value === '-') {
        this.consume();
        return { type: 'UNARY', op: '-', expr: this.parsePrimary() };
      }

      // Parenthesized expression
      if (this.matchPunct('(')) {
        const expr = this.parseExpr();
        this.expectPunct(')');
        return expr;
      }

      // Literals
      if (t.type === 'NUMBER') {
        this.consume();
        return { type: 'LITERAL', value: t.value };
      }
      if (t.type === 'STRING') {
        this.consume();
        return { type: 'LITERAL', value: t.value };
      }
      if (t.type === 'KEYWORD' && t.value === 'NULL') {
        this.consume();
        return { type: 'LITERAL', value: null };
      }
      if (t.type === 'KEYWORD' && (t.value === 'TRUE' || t.value === 'FALSE')) {
        this.consume();
        return { type: 'LITERAL', value: t.value === 'TRUE' };
      }

      // Function call or column reference
      if (t.type === 'IDENT' || t.type === 'KEYWORD') {
        const name = this.consume().value;

        // Function call e.g. COUNT(*), SUM(p.budget), COUNT(DISTINCT subdistrict)
        if (this.matchPunct('(')) {
          const funcName = name.toUpperCase();
          let distinct = false;
          const args = [];
          if (!(this.peek() && this.peek().type === 'PUNCT' && this.peek().value === ')')) {
            if (this.matchKeyword('DISTINCT')) distinct = true;
            if (this.peek() && this.peek().type === 'OP' && this.peek().value === '*') {
              this.consume();
              args.push({ type: 'STAR' });
            } else {
              do {
                args.push(this.parseExpr());
              } while (this.matchPunct(','));
            }
          }
          this.expectPunct(')');
          return { type: 'FUNC', name: funcName, distinct, args };
        }

        // Table.column
        if (this.matchPunct('.')) {
          const col = this.parseIdent();
          return { type: 'COLUMN', table: name, column: col };
        }

        return { type: 'COLUMN', table: null, column: name };
      }

      throw new Error(`ไม่เข้าใจนิพจน์ใกล้ "${t.value}"`);
    }
  }

  // -------------------- Evaluator & Executor --------------------
  const AGG_FUNCS = new Set(['COUNT', 'SUM', 'AVG', 'MIN', 'MAX']);

  function containsAggregate(expr) {
    if (!expr) return false;
    if (expr.type === 'FUNC' && AGG_FUNCS.has(expr.name)) return true;
    if (expr.type === 'BINARY') return containsAggregate(expr.left) || containsAggregate(expr.right);
    if (expr.type === 'UNARY') return containsAggregate(expr.expr);
    if (expr.type === 'IS_NULL' || expr.type === 'IN' || expr.type === 'LIKE') return containsAggregate(expr.expr);
    if (expr.type === 'BETWEEN') return containsAggregate(expr.expr) || containsAggregate(expr.low) || containsAggregate(expr.high);
    return false;
  }

  function exprToLabel(expr) {
    if (!expr) return '';
    if (expr.type === 'COLUMN') return expr.table ? `${expr.table}.${expr.column}` : expr.column;
    if (expr.type === 'FUNC') {
      const argStr = expr.args.map((a) => (a.type === 'STAR' ? '*' : exprToLabel(a))).join(', ');
      return `${expr.name}(${expr.distinct ? 'DISTINCT ' : ''}${argStr})`;
    }
    if (expr.type === 'LITERAL') return String(expr.value);
    if (expr.type === 'BINARY') return `${exprToLabel(expr.left)} ${expr.op} ${exprToLabel(expr.right)}`;
    return 'expr';
  }

  function resolveColumn(row, tablePrefix, colName, aliasValues) {
    const colLower = colName.toLowerCase();

    // Check computed aliases first (useful for HAVING / ORDER BY)
    if (!tablePrefix && aliasValues) {
      for (const k of Object.keys(aliasValues)) {
        if (k.toLowerCase() === colLower) return aliasValues[k];
      }
    }

    // Qualified lookup: table.col
    if (tablePrefix) {
      const prefixLower = tablePrefix.toLowerCase();
      for (const k of Object.keys(row)) {
        if (k.toLowerCase() === `${prefixLower}.${colLower}`) {
          return row[k];
        }
      }
      throw new Error(`ไม่พบคอลัมน์ "${tablePrefix}.${colName}"`);
    }

    // Unqualified lookup: exact key or suffix .col
    for (const k of Object.keys(row)) {
      if (k.toLowerCase() === colLower) return row[k];
    }
    const suffix = `.${colLower}`;
    const matches = Object.keys(row).filter((k) => k.toLowerCase().endsWith(suffix));
    if (matches.length >= 1) {
      // If multiple joined tables share the same column name, return first non-null or first match
      const nonNull = matches.find((m) => row[m] !== null && row[m] !== undefined);
      return row[nonNull || matches[0]];
    }

    throw new Error(`ไม่พบคอลัมน์ "${colName}" ในตารางที่เลือก`);
  }

  function sqlLikeMatch(val, pattern) {
    if (val === null || val === undefined || pattern === null || pattern === undefined) return false;
    const str = String(val);
    const escaped = String(pattern)
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/%/g, '.*')
      .replace(/_/g, '.');
    const regex = new RegExp(`^${escaped}$`, 'i');
    return regex.test(str);
  }

  function compareValues(a, b) {
    if (a === null || a === undefined) return b === null || b === undefined ? 0 : -1;
    if (b === null || b === undefined) return 1;
    if (typeof a === 'number' && typeof b === 'number') return a - b;
    const numA = Number(a);
    const numB = Number(b);
    if (!Number.isNaN(numA) && !Number.isNaN(numB) && String(a).trim() !== '' && String(b).trim() !== '') {
      return numA - numB;
    }
    return String(a).localeCompare(String(b), 'th');
  }

  function evalExpr(expr, row, groupRows, aliasValues) {
    if (!expr) return null;

    switch (expr.type) {
      case 'LITERAL':
        return expr.value;

      case 'COLUMN':
        return resolveColumn(row, expr.table, expr.column, aliasValues);

      case 'UNARY': {
        const v = evalExpr(expr.expr, row, groupRows, aliasValues);
        if (expr.op === '-') return v === null ? null : -Number(v);
        if (expr.op === 'NOT') return !v;
        return v;
      }

      case 'IS_NULL': {
        const v = evalExpr(expr.expr, row, groupRows, aliasValues);
        const isN = v === null || v === undefined;
        return expr.not ? !isN : isN;
      }

      case 'LIKE': {
        const v = evalExpr(expr.expr, row, groupRows, aliasValues);
        const p = evalExpr(expr.pattern, row, groupRows, aliasValues);
        const matched = sqlLikeMatch(v, p);
        return expr.not ? !matched : matched;
      }

      case 'IN': {
        const v = evalExpr(expr.expr, row, groupRows, aliasValues);
        if (v === null || v === undefined) return false;
        const matched = expr.list.some((item) => {
          const iv = evalExpr(item, row, groupRows, aliasValues);
          return compareValues(v, iv) === 0;
        });
        return expr.not ? !matched : matched;
      }

      case 'BETWEEN': {
        const v = evalExpr(expr.expr, row, groupRows, aliasValues);
        const lo = evalExpr(expr.low, row, groupRows, aliasValues);
        const hi = evalExpr(expr.high, row, groupRows, aliasValues);
        if (v === null || v === undefined) return false;
        const ok = compareValues(v, lo) >= 0 && compareValues(v, hi) <= 0;
        return expr.not ? !ok : ok;
      }

      case 'BINARY': {
        if (expr.op === 'AND') {
          return Boolean(evalExpr(expr.left, row, groupRows, aliasValues)) && Boolean(evalExpr(expr.right, row, groupRows, aliasValues));
        }
        if (expr.op === 'OR') {
          return Boolean(evalExpr(expr.left, row, groupRows, aliasValues)) || Boolean(evalExpr(expr.right, row, groupRows, aliasValues));
        }
        const l = evalExpr(expr.left, row, groupRows, aliasValues);
        const r = evalExpr(expr.right, row, groupRows, aliasValues);

        if (['+', '-', '*', '/'].includes(expr.op)) {
          if (l === null || r === null) return null;
          const nl = Number(l), nr = Number(r);
          if (expr.op === '+') return nl + nr;
          if (expr.op === '-') return nl - nr;
          if (expr.op === '*') return nl * nr;
          if (expr.op === '/') return nr === 0 ? null : nl / nr;
        }

        // SQL NULL comparison returns false
        if (l === null || l === undefined || r === null || r === undefined) return false;
        const cmp = compareValues(l, r);
        if (expr.op === '=') return cmp === 0;
        if (expr.op === '!=') return cmp !== 0;
        if (expr.op === '>') return cmp > 0;
        if (expr.op === '>=') return cmp >= 0;
        if (expr.op === '<') return cmp < 0;
        if (expr.op === '<=') return cmp <= 0;
        return false;
      }

      case 'FUNC': {
        const fn = expr.name;
        if (AGG_FUNCS.has(fn)) {
          const rows = groupRows || [row];
          if (fn === 'COUNT') {
            if (!expr.args.length || expr.args[0].type === 'STAR') {
              return rows.length;
            }
            const vals = rows
              .map((r) => evalExpr(expr.args[0], r, null, null))
              .filter((v) => v !== null && v !== undefined);
            if (expr.distinct) return new Set(vals.map(String)).size;
            return vals.length;
          }

          const vals = rows
            .map((r) => evalExpr(expr.args[0], r, null, null))
            .filter((v) => v !== null && v !== undefined);

          if (vals.length === 0) return null;
          if (fn === 'SUM') return vals.reduce((acc, v) => acc + Number(v), 0);
          if (fn === 'AVG') {
            const avg = vals.reduce((acc, v) => acc + Number(v), 0) / vals.length;
            return Math.round(avg * 100) / 100;
          }
          if (fn === 'MIN') return vals.reduce((min, v) => (compareValues(v, min) < 0 ? v : min), vals[0]);
          if (fn === 'MAX') return vals.reduce((max, v) => (compareValues(v, max) > 0 ? v : max), vals[0]);
        }

        // Scalar helper functions
        const argVals = expr.args.map((a) => evalExpr(a, row, groupRows, aliasValues));
        if (fn === 'UPPER') return argVals[0] == null ? null : String(argVals[0]).toUpperCase();
        if (fn === 'LOWER') return argVals[0] == null ? null : String(argVals[0]).toLowerCase();
        if (fn === 'LENGTH' || fn === 'LEN') return argVals[0] == null ? null : String(argVals[0]).length;
        if (fn === 'ROUND') {
          if (argVals[0] == null) return null;
          const dec = argVals[1] != null ? Number(argVals[1]) : 0;
          const factor = Math.pow(10, dec);
          return Math.round(Number(argVals[0]) * factor) / factor;
        }
        if (fn === 'COALESCE') return argVals.find((v) => v !== null && v !== undefined) ?? null;

        throw new Error(`ไม่รู้จักฟังก์ชัน "${fn}"`);
      }

      default:
        throw new Error(`ไม่รองรับนิพจน์ประเภท ${expr.type}`);
    }
  }

  // -------------------- Database Engine Class --------------------
  class SimulatedDatabase {
    constructor() {
      this.reset();
    }

    reset() {
      this.tables = createInitialDatabase();
    }

    findTableName(name) {
      const lower = name.toLowerCase();
      return Object.keys(this.tables).find((k) => k.toLowerCase() === lower) || null;
    }

    getTable(name) {
      const actual = this.findTableName(name);
      if (!actual) {
        const available = Object.keys(this.tables).join(', ');
        throw new Error(`ไม่พบตาราง "${name}" ในฐานข้อมูล (ตารางที่มีอยู่: ${available})`);
      }
      return { name: actual, table: this.tables[actual] };
    }

    getSchemaSummary() {
      return Object.keys(this.tables).map((name) => ({
        name,
        columns: this.tables[name].columns,
        rowCount: this.tables[name].rows.length
      }));
    }

    execute(sqlText) {
      const t0 = performance.now();
      const tokens = tokenize(sqlText);
      if (tokens.length === 0) {
        throw new Error('กรุณาพิมพ์คำสั่ง SQL ก่อนกดรัน');
      }
      const statements = splitStatements(tokens);
      let lastResult = null;
      const messages = [];
      let mutated = false;

      for (const stmtTokens of statements) {
        const parser = new Parser(stmtTokens);
        const ast = parser.parseStatement();
        if (!parser.eof()) {
          const extra = parser.peek();
          throw new Error(`ไวยากรณ์ไม่ถูกต้องใกล้คำว่า "${extra.value}"`);
        }
        lastResult = this.execAst(ast);
        if (lastResult.mutated) mutated = true;
        if (lastResult.message) messages.push(lastResult.message);
      }

      const elapsedMs = Math.max(0.1, Math.round((performance.now() - t0) * 10) / 10);
      return {
        ...lastResult,
        mutated,
        elapsedMs,
        summaryMessage: messages.join(' • ')
      };
    }

    execAst(ast) {
      switch (ast.type) {
        case 'SHOW_TABLES': {
          const rows = Object.keys(this.tables).map((name) => ({
            table_name: name,
            columns: this.tables[name].columns.length,
            rows: this.tables[name].rows.length
          }));
          return {
            kind: 'SELECT',
            columns: ['table_name', 'columns', 'rows'],
            rows,
            mutated: false,
            message: `แสดงรายชื่อตารางทั้งหมด ${rows.length} ตาราง`
          };
        }

        case 'DESCRIBE': {
          const { name, table } = this.getTable(ast.table);
          const rows = table.columns.map((c) => ({
            column_name: c.name,
            data_type: c.type,
            key: c.key || '-'
          }));
          return {
            kind: 'SELECT',
            columns: ['column_name', 'data_type', 'key'],
            rows,
            mutated: false,
            message: `โครงสร้างตาราง ${name} (${rows.length} คอลัมน์)`
          };
        }

        case 'CREATE_TABLE': {
          if (this.findTableName(ast.table)) {
            throw new Error(`มีตาราง "${ast.table}" อยู่แล้วในฐานข้อมูล`);
          }
          this.tables[ast.table] = {
            columns: ast.columns,
            rows: []
          };
          return {
            kind: 'DDL',
            columns: ['column_name', 'data_type', 'key'],
            rows: ast.columns.map((c) => ({ column_name: c.name, data_type: c.type, key: c.key || '-' })),
            mutated: true,
            message: `สร้างตาราง "${ast.table}" สำเร็จ (${ast.columns.length} คอลัมน์)`
          };
        }

        case 'DROP_TABLE': {
          const actual = this.findTableName(ast.table);
          if (!actual) {
            if (ast.ifExists) {
              return { kind: 'DDL', columns: [], rows: [], mutated: false, message: `ไม่พบตาราง "${ast.table}" (ข้ามเนื่องจากระบุ IF EXISTS)` };
            }
            throw new Error(`ไม่พบตาราง "${ast.table}"`);
          }
          delete this.tables[actual];
          return {
            kind: 'DDL',
            columns: [],
            rows: [],
            mutated: true,
            message: `ลบตาราง "${actual}" เรียบร้อยแล้ว`
          };
        }

        case 'SELECT':
          return this.execSelect(ast);

        case 'INSERT':
          return this.execInsert(ast);

        case 'UPDATE':
          return this.execUpdate(ast);

        case 'DELETE':
          return this.execDelete(ast);

        default:
          throw new Error(`ไม่รองรับคำสั่ง ${ast.type}`);
      }
    }

    execSelect(ast) {
      let workingRows = [];
      const tableMetaList = []; // [{ alias, tableName, columns }]

      if (!ast.from) {
        workingRows = [{}];
      } else {
        const { name: baseName, table: baseTable } = this.getTable(ast.from.table);
        const baseAlias = ast.from.alias;
        tableMetaList.push({ alias: baseAlias, tableName: baseName, columns: baseTable.columns });

        workingRows = baseTable.rows.map((r) => {
          const qualified = {};
          baseTable.columns.forEach((c) => {
            qualified[`${baseAlias}.${c.name}`] = r[c.name] !== undefined ? r[c.name] : null;
          });
          return qualified;
        });

        // Process JOINs
        for (const join of ast.joins) {
          const { name: jName, table: jTable } = this.getTable(join.table);
          const jAlias = join.alias;
          tableMetaList.push({ alias: jAlias, tableName: jName, columns: jTable.columns });

          const nullRight = {};
          jTable.columns.forEach((c) => { nullRight[`${jAlias}.${c.name}`] = null; });

          const nextRows = [];
          if (join.joinType === 'RIGHT') {
            const nullLeft = {};
            if (workingRows[0]) {
              Object.keys(workingRows[0]).forEach((k) => { nullLeft[k] = null; });
            } else {
              tableMetaList.slice(0, -1).forEach((m) => m.columns.forEach((c) => { nullLeft[`${m.alias}.${c.name}`] = null; }));
            }
            for (const rRow of jTable.rows) {
              const qRight = {};
              jTable.columns.forEach((c) => { qRight[`${jAlias}.${c.name}`] = rRow[c.name] !== undefined ? rRow[c.name] : null; });
              let matched = false;
              for (const lRow of workingRows) {
                const combined = { ...lRow, ...qRight };
                if (evalExpr(join.on, combined, null, null)) {
                  nextRows.push(combined);
                  matched = true;
                }
              }
              if (!matched) nextRows.push({ ...nullLeft, ...qRight });
            }
          } else {
            for (const lRow of workingRows) {
              let matched = false;
              for (const rRow of jTable.rows) {
                const qRight = {};
                jTable.columns.forEach((c) => { qRight[`${jAlias}.${c.name}`] = rRow[c.name] !== undefined ? rRow[c.name] : null; });
                const combined = { ...lRow, ...qRight };
                if (evalExpr(join.on, combined, null, null)) {
                  nextRows.push(combined);
                  matched = true;
                }
              }
              if (!matched && join.joinType === 'LEFT') {
                nextRows.push({ ...lRow, ...nullRight });
              }
            }
          }
          workingRows = nextRows;
        }
      }

      // WHERE filter
      if (ast.where) {
        workingRows = workingRows.filter((row) => Boolean(evalExpr(ast.where, row, null, null)));
      }

      // Determine aggregation mode
      const hasSelectAgg = ast.columns.some((c) => containsAggregate(c.expr));
      const isGrouped = Boolean(ast.groupBy) || hasSelectAgg;

      let groupedEntries = []; // [{ sampleRow, rows }]
      if (isGrouped) {
        if (ast.groupBy && ast.groupBy.length > 0) {
          const map = new Map();
          for (const row of workingRows) {
            const keyParts = ast.groupBy.map((gExpr) => {
              const val = evalExpr(gExpr, row, null, null);
              return val === null || val === undefined ? '__NULL__' : String(val);
            });
            const key = keyParts.join('||');
            if (!map.has(key)) map.set(key, { sampleRow: row, rows: [] });
            map.get(key).rows.push(row);
          }
          groupedEntries = Array.from(map.values());
        } else {
          // Single aggregate group across all filtered rows (even if 0 rows for COUNT(*))
          groupedEntries = [{ sampleRow: workingRows[0] || {}, rows: workingRows }];
        }
      } else {
        groupedEntries = workingRows.map((row) => ({ sampleRow: row, rows: [row] }));
      }

      // Build output column definitions
      const outputColumns = [];
      const expandedSelectors = [];

      for (const colSpec of ast.columns) {
        if (colSpec.expr.type === 'STAR') {
          const targetMeta = colSpec.expr.table
            ? tableMetaList.filter((m) => m.alias.toLowerCase() === colSpec.expr.table.toLowerCase() || m.tableName.toLowerCase() === colSpec.expr.table.toLowerCase())
            : tableMetaList;

          if (targetMeta.length === 0) {
            throw new Error(`ไม่พบตาราง "${colSpec.expr.table || '*'}"`);
          }
          for (const meta of targetMeta) {
            for (const c of meta.columns) {
              const outName = outputColumns.includes(c.name) ? `${meta.alias}.${c.name}` : c.name;
              outputColumns.push(outName);
              expandedSelectors.push({
                outName,
                expr: { type: 'COLUMN', table: meta.alias, column: c.name }
              });
            }
          }
        } else {
          const outName = colSpec.alias || (colSpec.expr.type === 'COLUMN' ? colSpec.expr.column : exprToLabel(colSpec.expr));
          outputColumns.push(outName);
          expandedSelectors.push({ outName, expr: colSpec.expr });
        }
      }

      // Project & apply HAVING
      let projected = [];
      for (const entry of groupedEntries) {
        const outRow = {};
        const aliasValues = {};
        for (const sel of expandedSelectors) {
          const val = evalExpr(sel.expr, entry.sampleRow, entry.rows, aliasValues);
          outRow[sel.outName] = val;
          aliasValues[sel.outName] = val;
        }
        if (ast.having) {
          const pass = evalExpr(ast.having, entry.sampleRow, entry.rows, aliasValues);
          if (!pass) continue;
        }
        projected.push({ outRow, sampleRow: entry.sampleRow, rows: entry.rows, aliasValues });
      }

      // DISTINCT
      if (ast.distinct) {
        const seen = new Set();
        projected = projected.filter((p) => {
          const sig = JSON.stringify(outputColumns.map((c) => p.outRow[c]));
          if (seen.has(sig)) return false;
          seen.add(sig);
          return true;
        });
      }

      // ORDER BY
      if (ast.orderBy && ast.orderBy.length > 0) {
        projected.sort((a, b) => {
          for (const ord of ast.orderBy) {
            const va = evalExpr(ord.expr, a.sampleRow, a.rows, a.aliasValues);
            const vb = evalExpr(ord.expr, b.sampleRow, b.rows, b.aliasValues);
            const cmp = compareValues(va, vb);
            if (cmp !== 0) return ord.dir === 'DESC' ? -cmp : cmp;
          }
          return 0;
        });
      }

      // LIMIT / OFFSET
      if (ast.limit !== null) {
        projected = projected.slice(ast.offset, ast.offset + ast.limit);
      }

      const finalRows = projected.map((p) => p.outRow);
      return {
        kind: 'SELECT',
        columns: outputColumns,
        rows: finalRows,
        mutated: false,
        message: `พบข้อมูล ${finalRows.length} แถว`
      };
    }

    execInsert(ast) {
      const { name, table } = this.getTable(ast.table);
      const targetCols = ast.columns
        ? ast.columns.map((c) => {
            const found = table.columns.find((tc) => tc.name.toLowerCase() === c.toLowerCase());
            if (!found) throw new Error(`ไม่พบคอลัมน์ "${c}" ในตาราง "${name}"`);
            return found.name;
          })
        : table.columns.map((c) => c.name);

      const pkCol = table.columns.find((c) => c.key === 'PK');
      const insertedRows = [];

      for (const valExprs of ast.rows) {
        if (valExprs.length !== targetCols.length) {
          throw new Error(`จำนวนค่าใน VALUES (${valExprs.length}) ไม่ตรงกับจำนวนคอลัมน์ (${targetCols.length})`);
        }
        const newRow = {};
        table.columns.forEach((c) => { newRow[c.name] = null; });
        targetCols.forEach((colName, idx) => {
          newRow[colName] = evalExpr(valExprs[idx], {}, null, null);
        });

        // PK uniqueness check
        if (pkCol) {
          const pkVal = newRow[pkCol.name];
          if (pkVal === null || pkVal === undefined) {
            throw new Error(`Primary Key "${pkCol.name}" ห้ามเป็นค่าว่าง (NOT NULL)`);
          }
          const dup = table.rows.some((r) => compareValues(r[pkCol.name], pkVal) === 0);
          if (dup) {
            throw new Error(`Primary Key ซ้ำ! มีค่า ${pkCol.name} = ${pkVal} อยู่แล้วในตาราง "${name}"`);
          }
        }
        table.rows.push(newRow);
        insertedRows.push(newRow);
      }

      return {
        kind: 'DML',
        affectedTable: name,
        columns: table.columns.map((c) => c.name),
        rows: table.rows.slice(),
        mutated: true,
        message: `INSERT สำเร็จ • เพิ่มข้อมูล ${insertedRows.length} แถว ลงในตาราง ${name}`
      };
    }

    execUpdate(ast) {
      const { name, table } = this.getTable(ast.table);
      // Validate assignment columns
      const assignments = ast.assignments.map((a) => {
        const found = table.columns.find((tc) => tc.name.toLowerCase() === a.col.toLowerCase());
        if (!found) throw new Error(`ไม่พบคอลัมน์ "${a.col}" ในตาราง "${name}"`);
        return { col: found.name, valueExpr: a.value };
      });

      let affected = 0;
      table.rows.forEach((r) => {
        const qRow = {};
        table.columns.forEach((c) => { qRow[`${name}.${c.name}`] = r[c.name]; });
        const matched = ast.where ? Boolean(evalExpr(ast.where, qRow, null, null)) : true;
        if (matched) {
          assignments.forEach((a) => {
            r[a.col] = evalExpr(a.valueExpr, qRow, null, null);
          });
          affected++;
        }
      });

      return {
        kind: 'DML',
        affectedTable: name,
        warning: !ast.where ? 'ข้อควรระวังข้อสอบจริง: คุณรันคำสั่ง UPDATE โดยไม่มีเงื่อนไข WHERE ทำให้ข้อมูลถูกแก้ไขทุกแถวในตาราง!' : null,
        columns: table.columns.map((c) => c.name),
        rows: table.rows.slice(),
        mutated: true,
        message: `UPDATE สำเร็จ • แก้ไขข้อมูล ${affected} แถว ในตาราง ${name}`
      };
    }

    execDelete(ast) {
      const { name, table } = this.getTable(ast.table);
      const before = table.rows.length;
      if (!ast.where) {
        table.rows = [];
      } else {
        table.rows = table.rows.filter((r) => {
          const qRow = {};
          table.columns.forEach((c) => { qRow[`${name}.${c.name}`] = r[c.name]; });
          return !Boolean(evalExpr(ast.where, qRow, null, null));
        });
      }
      const deleted = before - table.rows.length;
      return {
        kind: 'DML',
        affectedTable: name,
        warning: !ast.where ? 'ข้อควรระวังข้อสอบจริง: คุณรันคำสั่ง DELETE โดยไม่มีเงื่อนไข WHERE ทำให้ข้อมูลถูกลบทั้งตาราง! (กด "รีเซ็ตฐานข้อมูล" เพื่อกู้คืนได้)' : null,
        columns: table.columns.map((c) => c.name),
        rows: table.rows.slice(),
        mutated: true,
        message: `DELETE สำเร็จ • ลบข้อมูล ${deleted} แถว ออกจากตาราง ${name}`
      };
    }
  }

  // -------------------- Presets & SQL Challenges --------------------
  global.SQL_PRESETS = [
    {
      label: 'โจทย์ 1: นับผู้สูงอายุมาบตาพุด',
      sql: `SELECT COUNT(*) AS elderly_count\nFROM citizens\nWHERE subdistrict = 'มาบตาพุด'\n  AND age >= 60;`
    },
    {
      label: 'โจทย์ 2: งบประมาณชุมชน > 1 ล้าน (INNER JOIN)',
      sql: `SELECT c.community_name,\n       SUM(p.budget) AS total_budget\nFROM communities c\nINNER JOIN projects p ON c.community_id = p.community_id\nWHERE p.fiscal_year = 2569\nGROUP BY c.community_name\nHAVING SUM(p.budget) > 1000000\nORDER BY total_budget DESC;`
    },
    {
      label: 'เทียบ LEFT JOIN (เห็นชุมชนที่ไม่มีโครงการ)',
      sql: `SELECT c.community_name,\n       COUNT(p.project_id) AS project_count,\n       SUM(p.budget) AS total_budget\nFROM communities c\nLEFT JOIN projects p ON c.community_id = p.community_id\nGROUP BY c.community_name\nORDER BY total_budget DESC;`
    },
    {
      label: 'สรุปสถิติประชากรแยกตามตำบล',
      sql: `SELECT subdistrict,\n       COUNT(*) AS total_citizens,\n       AVG(age) AS avg_age,\n       MAX(age) AS max_age\nFROM citizens\nGROUP BY subdistrict\nORDER BY total_citizens DESC;`
    },
    {
      label: 'สรุปเรื่องร้องเรียนตามสถานะ',
      sql: `SELECT status, COUNT(*) AS total\nFROM complaints\nGROUP BY status\nORDER BY total DESC;`
    },
    {
      label: 'ทดลอง INSERT เรื่องร้องเรียน',
      sql: `INSERT INTO complaints (complaint_id, topic, subdistrict, status, reported_date)\nVALUES (107, 'ไฟฟ้าส่องสว่างชำรุดหน้าวัดโสภณ', 'มาบตาพุด', 'รอดำเนินการ', '2026-11-20');`
    },
    {
      label: 'ทดลอง UPDATE สถานะเรื่องร้องเรียน',
      sql: `UPDATE complaints\nSET status = 'ดำเนินการแล้วเสร็จ'\nWHERE complaint_id = 103;`
    },
    {
      label: 'ทดลอง DELETE รายการ',
      sql: `DELETE FROM complaints\nWHERE complaint_id = 105;`
    }
  ];

  global.SQL_CHALLENGES = [
    {
      id: 'c1',
      title: 'ภารกิจ 1: นับผู้สูงอายุตำบลมาบตาพุด',
      prompt: 'เขียนคำสั่ง SQL นับจำนวนประชาชนในตาราง citizens ที่อยู่ในตำบล "มาบตาพุด" และมีอายุตั้งแต่ 60 ปีขึ้นไป (ผลลัพธ์ต้องได้ 5 คน)',
      hint: "SELECT COUNT(*) FROM citizens WHERE subdistrict = 'มาบตาพุด' AND age >= 60;",
      check: (res) => {
        if (res.kind !== 'SELECT' || res.rows.length !== 1) return false;
        const vals = Object.values(res.rows[0]);
        return vals.some((v) => Number(v) === 5);
      }
    },
    {
      id: 'c2',
      title: 'ภารกิจ 2: ค้นหารายชื่อประชาชนอายุ 70 ปีขึ้นไป',
      prompt: 'แสดง full_name และ age ของประชาชนทุกคนในตาราง citizens ที่มีอายุตั้งแต่ 70 ปีขึ้นไป เรียงจากอายุมากไปน้อย',
      hint: 'SELECT full_name, age FROM citizens WHERE age >= 70 ORDER BY age DESC;',
      check: (res) => {
        if (res.kind !== 'SELECT' || res.rows.length !== 2) return false;
        const ages = res.rows.map((r) => Number(r.age ?? Object.values(r)[1]));
        return ages[0] === 77 && ages[1] === 72;
      }
    },
    {
      id: 'c3',
      title: 'ภารกิจ 3: ชุมชนที่ได้งบปี 2569 เกิน 1,000,000 บาท',
      prompt: 'เชื่อมตาราง communities กับ projects แสดงชื่อชุมชนและงบรวมปี 2569 เฉพาะชุมชนที่งบรวม > 1,000,000 บาท เรียงจากมากไปน้อย (ต้องพบ 3 ชุมชน)',
      hint: 'ใช้ INNER JOIN + WHERE fiscal_year = 2569 + GROUP BY + HAVING SUM(budget) > 1000000 + ORDER BY ... DESC',
      check: (res) => {
        if (res.kind !== 'SELECT' || res.rows.length !== 3) return false;
        const firstVals = Object.values(res.rows[0]);
        return firstVals.some((v) => String(v).includes('ตลาดมาบตาพุด')) && firstVals.some((v) => Number(v) === 2100000);
      }
    },
    {
      id: 'c4',
      title: 'ภารกิจ 4: หาชุมชนที่ยังไม่มีโครงการเลย (LEFT JOIN)',
      prompt: 'ใช้ LEFT JOIN ระหว่าง communities และ projects เพื่อค้นหาชุมชนที่ยังไม่มีโครงการเลย (เงื่อนไข WHERE p.project_id IS NULL)',
      hint: 'SELECT c.community_name FROM communities c LEFT JOIN projects p ON c.community_id = p.community_id WHERE p.project_id IS NULL;',
      check: (res) => {
        if (res.kind !== 'SELECT' || res.rows.length !== 1) return false;
        return Object.values(res.rows[0]).some((v) => String(v).includes('วัดโสภณ'));
      }
    },
    {
      id: 'c5',
      title: 'ภารกิจ 5: นับเรื่องร้องเรียนที่ยัง "รอดำเนินการ"',
      prompt: 'แสดงรายการเรื่องร้องเรียนในตาราง complaints ที่มีสถานะเป็น "รอดำเนินการ" ทั้งหมด',
      hint: "SELECT * FROM complaints WHERE status = 'รอดำเนินการ';",
      check: (res) => {
        if (res.kind !== 'SELECT' || res.rows.length === 0) return false;
        return res.rows.every((r) => String(r.status || '').includes('รอดำเนินการ'));
      }
    }
  ];

  global.SimulatedDatabase = SimulatedDatabase;
})(window);
