CREATE todoist_database;

CREATE TABLE Tasks (
    task_id  SERIAL PRIMARY KEY,
    content TEXT,
    description TEXT,
    due_date DATE,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    project_id INTEGER,
    user_id INTEGER,
    FOREIGN KEY project_id REFERENCES Projects(project_id) ON DELETE CASCADE
    CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE Projects (
    project_id  SERIAL PRIMARY KEY,
    name TEXT,
    color TEXT,
    is_favorite BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INTEGER,
    CONSTRAINT fk_user FOREIGN KEY user_id REFERENCES Users(user_id) ON DELETE CASCADE
);

CREATE TABLE Users (
    user_id INTEGER SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    default_project INTEGER,
    role TEXT DEFAULT 'user'
);

CREATE TABLE comments (
    comment_id  SERIAL PRIMARY KEY,
    content TEXT NOT NULL,
    posted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    task_id INTEGER,
    project_id INTEGER,
    user_id INTEGER,
    CONSTRAINT fk_task FOREIGN KEY (task_id) REFERENCES tasks(task_id) ON DELETE CASCADE,
    CONSTRAINT fk_project FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE,
    CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES users(user_id),
    CONSTRAINT check_comment_reference CHECK (
        (task_id IS NOT NULL AND project_id IS NULL) OR
        (task_id IS NULL AND project_id IS NOT NULL)
    )
);


-- @everyone Next project we will build a clone of todoist with some of the features

-- Tasks
-- - Create, Update, Delete a task
-- - Each task will have content, description, due date, is_completed, created_at

-- Project
-- - CRUD on projects
-- - Each project will have name, color, is_favorite, 

-- One project will contain multiple tasks. One task can belong to only one project
-- Build REST APIs for these two entities