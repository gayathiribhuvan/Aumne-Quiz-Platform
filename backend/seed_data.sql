INSERT INTO quizzes (id, title) VALUES (1, 'Python Basics');
INSERT INTO quizzes (id, title) VALUES (2, 'FastAPI Mastery');

INSERT INTO questions (quiz_id, text, answer) VALUES (1, 'What is the keyword for defining a function?', 'def');
INSERT INTO questions (quiz_id, text, answer) VALUES (1, 'How do you start a comment in Python?', '#');
INSERT INTO questions (quiz_id, text, answer) VALUES (1, 'What is the data type for a list?', 'list');

INSERT INTO questions (quiz_id, text, answer) VALUES (2, 'Who is the creator of FastAPI?', 'Tiangolo');
INSERT INTO questions (quiz_id, text, answer) VALUES (2, 'What decorator starts a GET route?', '@app.get');
