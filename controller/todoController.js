import Todo from "../models/todo.js";

export const getTodos = async (req, res) => {
  try {
    // Only return todos for the authenticated user
    const todos = await Todo.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: {
        todos
      }
    });
  } catch (error) {
    console.error("Get todos error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching todos",
      error: error.message
    });
  }
};

export const createTodo = async (req, res) => {
  try {
    // Add userId to the todo
    const todoData = {
      ...req.body,
      userId: req.userId
    };
    
    // Add image path if uploaded
    if (req.file) {
      todoData.image = req.file.path;
    }
    
    const todo = await Todo.create(todoData);
    
    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: {
        todo
      }
    });
  } catch (error) {
    console.error("Create todo error:", error);
    res.status(500).json({
      success: false,
      message: "Server error creating todo",
      error: error.message
    });
  }
};

export const updateTodo = async (req, res) => {
  try {
    // Prepare update data
    const updateData = { ...req.body };
    
    // Add image path if uploaded
    if (req.file) {
      updateData.image = req.file.path;
    }
    
    // Find todo and ensure it belongs to the authenticated user
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      updateData,
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or access denied"
      });
    }

    res.json({
      success: true,
      message: "Todo updated successfully",
      data: {
        todo
      }
    });
  } catch (error) {
    console.error("Update todo error:", error);
    res.status(500).json({
      success: false,
      message: "Server error updating todo",
      error: error.message
    });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    // Find and delete todo ensuring it belongs to the authenticated user
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or access denied"
      });
    }

    res.json({
      success: true,
      message: "Todo deleted successfully"
    });
  } catch (error) {
    console.error("Delete todo error:", error);
    res.status(500).json({
      success: false,
      message: "Server error deleting todo",
      error: error.message
    });
  }
};
