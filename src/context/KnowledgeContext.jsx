import { createContext, useContext, useEffect, useState } from "react";

const KnowledgeContext = createContext();

export const KnowledgeProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("knowledge_users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const [currentUserId, setCurrentUserId] = useState(() => {
    return sessionStorage.getItem("current_user_id") || null;
  });

  useEffect(() => {
    localStorage.setItem("knowledge_users", JSON.stringify(users));
  }, [users]);

  const createUser = (name, mobile, pin) => {
    const newUser = {
      id: crypto.randomUUID(),
      name,
      mobile,
      pin,
      questions: [],
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);

    sessionStorage.setItem("current_user_id", newUser.id);
    setCurrentUserId(newUser.id);

    return newUser;
  };

  const loginUser = (userId, pin) => {
    const user = users.find((user) => user.id === userId);

    if (!user) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (user.pin !== pin) {
      return {
        success: false,
        message: "Incorrect PIN",
      };
    }

    sessionStorage.setItem("current_user_id", user.id);
    setCurrentUserId(user.id);

    return {
      success: true,
      user,
    };
  };

  const logout = () => {
    sessionStorage.removeItem("current_user_id");
    setCurrentUserId(null);
  };

  // ADD QUESTION
  const addQuestion = (questionData) => {
    if (!currentUserId) return;

    const newQuestion = {
      id: crypto.randomUUID(),
      question: questionData.question,
      answer: questionData.answer || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === currentUserId
          ? {
              ...user,
              questions: [...user.questions, newQuestion],
            }
          : user
      )
    );

    return newQuestion;
  };

  // UPDATE QUESTION
  const updateQuestion = (questionId, questionData) => {
    if (!currentUserId) return;

    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user.id !== currentUserId) return user;

        return {
          ...user,
          questions: user.questions.map((question) =>
            question.id === questionId
              ? {
                  ...question,
                  question: questionData.question,
                  answer: questionData.answer,
                  updatedAt: new Date().toISOString(),
                }
              : question
          ),
        };
      })
    );
  };

  // DELETE QUESTION
  const deleteQuestion = (questionId) => {
    if (!currentUserId) return;

    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === currentUserId
          ? {
              ...user,
              questions: user.questions.filter(
                (question) => question.id !== questionId
              ),
            }
          : user
      )
    );
  };

  const currentUser = users.find(
    (user) => user.id === currentUserId
  );

  return (
    <KnowledgeContext.Provider
      value={{
        users,
        currentUser,
        currentUserId,
        createUser,
        loginUser,
        logout,
        addQuestion,
        updateQuestion,
        deleteQuestion,
      }}
    >
      {children}
    </KnowledgeContext.Provider>
  );
};

export const useKnowledge = () => {
  return useContext(KnowledgeContext);
};