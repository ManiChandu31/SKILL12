package snippet;

public class Snippet {
	#SKILL - 12  Full-Stack CRUD Application using React & Spring Boot  
	Prerequisites: 
	 Basic Understanding of Spring Boot 
	 Basic understanding of React  
	 Ability to integrate frontend & backend 
	A student management system needs full CRUD operations where the React frontend 
	communicates with a Spring Boot backend through REST APIs.  Users should be able to add, 
	view, update, and delete student records through a simple UI, and all operations must update the 
	data immediately without page reloads.  
	Your task is to build both the backend (Spring Boot) and frontend (React) parts and integrate 
	them into a working full-stack application. 
	Tasks: 
	Backend – Spring Boot 
	1. Create CRUD REST endpoints in Spring Boot: 
	a. POST /students → Add a new student 
	b. GET /students → Retrieve all students 
	c. PUT /students/{id} → Update an existing student 
	d. DELETE /students/{id} → Delete a student by ID 
	e. Implement a Service layer and Repository layer. 
	f. 
	Use @RestController, @PostMapping, @GetMapping, @PutMapping, 
	@DeleteMapping. 
	g. Return responses using ResponseEntity. 
	Frontend – React 
	2. Create a React component StudentList: 
	a) Use axios to call GET /students. 
	b) Display all students in a table/list. 
	c) Include Delete and Update buttons for each row. 
	3. Create a React form AddStudent: 
	a) Use useState to capture form inputs (name, email, course). 
	T E A M FSAD 
	P a g e 26 | 42 
	24SDCS02 / 24SDCS02E / 24SDCS02P / 24SDCS02L – FSAD WORKBOOK 
	b) Submit data to backend using axios POST. 
	c) Clear form after successful submission. 
	4. Implement Update and Delete features: 
	a. Delete: call axios DELETE and remove the student from UI. 
	b. Update: 
	i. 
	Prefill form with selected student data 
	ii. Call axios PUT to update the record 
	5. Ensure the StudentList updates automatically after: 
	a) Adding a student 
	b) Updating a student 
	c) Deleting a student 
	This can be done using state updates or refetching data after each operation. 
	6. Push the full-stack project into one GitHub repository. The repository must contain two 
	folders with the following structure: 
	• frontend/ → React code 
	• backend/ → Spring Boot code 
}

