const http = require('http');
const url = require('url');

// Mock data
let students = [
  { id: 1, name: 'John Doe', email: 'john@example.com', course: 'Computer Science' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', course: 'Engineering' },
  { id: 3, name: 'Bob Wilson', email: 'bob@example.com', course: 'Business' }
];

let nextId = 4;

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // GET all students
  if (req.method === 'GET' && pathname === '/api/students') {
    res.writeHead(200);
    res.end(JSON.stringify(students));
  }
  // GET student by ID
  else if (req.method === 'GET' && pathname.match(/^\/api\/students\/\d+$/)) {
    const id = parseInt(pathname.split('/')[3]);
    const student = students.find(s => s.id === id);
    if (student) {
      res.writeHead(200);
      res.end(JSON.stringify(student));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Student not found' }));
    }
  }
  // POST - Create new student
  else if (req.method === 'POST' && pathname === '/api/students') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const newStudent = JSON.parse(body);
        newStudent.id = nextId++;
        students.push(newStudent);
        res.writeHead(201);
        res.end(JSON.stringify(newStudent));
      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
  }
  // PUT - Update student
  else if (req.method === 'PUT' && pathname.match(/^\/api\/students\/\d+$/)) {
    const id = parseInt(pathname.split('/')[3]);
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });
      req.on('end', () => {
        try {
          const updatedData = JSON.parse(body);
          students[index] = { ...students[index], ...updatedData, id };
          res.writeHead(200);
          res.end(JSON.stringify(students[index]));
        } catch (e) {
          res.writeHead(400);
          res.end(JSON.stringify({ error: 'Invalid JSON' }));
        }
      });
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Student not found' }));
    }
  }
  // DELETE student
  else if (req.method === 'DELETE' && pathname.match(/^\/api\/students\/\d+$/)) {
    const id = parseInt(pathname.split('/')[3]);
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
      students.splice(index, 1);
      res.writeHead(204);
      res.end();
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Student not found' }));
    }
  }
  // Not found
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

const PORT = 8080;
server.listen(PORT, () => {
  console.log(`😊 API Mock Server started on http://localhost:${PORT}`);
  console.log(`📚 Available endpoints:`);
  console.log(`   GET    /api/students - Get all students`);
  console.log(`   POST   /api/students - Create new student`);
  console.log(`   PUT    /api/students/:id - Update student`);
  console.log(`   DELETE /api/students/:id - Delete student`);
});
