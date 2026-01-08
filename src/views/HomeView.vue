<template>
  <div class="container">
    <h1>📝 Quản lý Task Đội Nhóm</h1>
    
    <div class="input-group">
      <input v-model="taskName" placeholder="Việc cần làm là gì?" @keyup.enter="addTask" />
      <button @click="addTask">Thêm</button>
    </div>

    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item">
        <span>{{ task.name }}</span>
        <button @click="deleteTask(task.id)">❌</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { db } from '../firebase'; // Import kết nối Firebase
import { collection, addDoc, getDocs, deleteDoc, doc, onSnapshot } from 'firebase/firestore';

const taskName = ref('');
const tasks = ref([]);

// 1. Hàm Thêm Task lên Firebase
const addTask = async () => {
  if (taskName.value.trim() === '') return;
  
  try {
    await addDoc(collection(db, "tasks"), {
      name: taskName.value,
      createdAt: new Date()
    });
    taskName.value = ''; // Xóa trắng ô nhập sau khi thêm
  } catch (e) {
    console.error("Lỗi khi thêm task: ", e);
  }
};

// 2. Hàm Lấy dữ liệu Real-time (Tự động cập nhật khi nhóm làm việc)
onMounted(() => {
  onSnapshot(collection(db, "tasks"), (snapshot) => {
    tasks.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  });
});

// 3. Hàm Xóa Task
const deleteTask = async (id) => {
  await deleteDoc(doc(db, "tasks", id));
};
</script>

<style scoped>
.container { max-width: 500px; margin: 50px auto; font-family: sans-serif; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
input { flex: 1; padding: 10px; }
button { padding: 10px 20px; cursor: pointer; }
.task-list { list-style: none; padding: 0; }
.task-item { display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid #eee; }
</style>