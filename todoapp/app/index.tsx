import React, { useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";

interface TodoType {
  id: number;
  task: string;
  isDone: boolean;
}

const Index = () => {
  const [todos, setTodos] = useState<TodoType[]>([
    { id: 1, task: "Buy groceries", isDone: false },
    { id: 2, task: "Walk the dog", isDone: true },
    { id: 3, task: "Read a book", isDone: false },
    { id: 4, task: "Write code", isDone: false },
    { id: 5, task: "Exercise", isDone: true },
  ]);

  const deleteTodo = (id: number) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  const doneTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              isDone: !todo.isDone,
            }
          : todo
      )
    );
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 20,
        margin: 10,
        marginLeft: 20,
      }}
    >
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            fontSize: 40,
            padding: 10,
            fontWeight: "bold",
          }}
        >
          Todo App
        </Text>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 16,
              marginBottom: 20,
              backgroundColor: "#fff",
              borderRadius: 10,
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 5,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <Checkbox
                value={item.isDone}
                onValueChange={() => doneTodo(item.id)}
                style={{ width: 24, height: 24 }}
                color={item.isDone ? "#099" : ""}
              />
              <Text
                style={[
                  item.isDone
                    ? {
                        textDecorationLine: "line-through",
                        color: "#033",
                        fontWeight: "100",
                      }
                    : "",
                  {
                    fontSize: 16,
                    fontWeight: "500",
                  },
                ]}
              >
                {item.task}
              </Text>
            </View>

            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
              <Ionicons name="trash" size={24} color={"red"} />
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default Index;
