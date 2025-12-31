import { useState } from 'react';
import mockitems from './mock.json';
import { FoodList } from '@/components/FoodList';
import { FoodForm } from '@/components/FoodForm';
import { Modal } from '@/components/Modal';
import Layout from '@/components/Layout';
import Input from '@/components/Input';
import styles from './App.module.css';
import Button from '@/components/Button';

function App() {
  const [items, setItems] = useState(mockitems); // item리스트에 변화가 있는 삭제, 추가 일때 만든다
  const [order, setOrder] = useState('createdAt'); // item의 정렬순서 변화가 있는 최신순, 베스트순 일때 만든다
  const [keyword, setKeyword] = useState(''); // 검색 기능의  input
  const [isCreateFoodOpen, setIsCreateFoodOpen] = useState(false);

  const handleLatestClick = () => setOrder('createdAt');
  const handleCalorieClick = () => setOrder('calorie');
  const handleKeywordChange = (event) => setKeyword(event.target.value);

  const handleDelete = (id) => {
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
  }; // state는 여기있지만 실행은 내려가야 함

  const handleCreate = (data) => {
    const now = new Date();
    const newItem = {
      id: items.length + 1,
      ...data,
      createdAt: now.valueOf(),
      updatedAt: now.valueOf(),
    };
    setItems([newItem, ...items]);
    setIsCreateFoodOpen(false);
  };

  const handleUpdate = (id, data) => {
    const index = items.findIndex((item) => item.id === id);
    const now = new Date();
    const newItem = {
      ...items[index],
      ...data,
      updateAt: now.valueOf(),
    };
    const newItems = [
      ...items.slice(0, index),
      newItem,
      ...items.slice(index + 1),
    ];
    setItems(newItems);
  };

  const resultItems = items
    .toSorted((a, b) => b[order] - a[order])
    .filter(
      (item) => item.title.includes(keyword) || item.content.includes(keyword),
    );

  return (
    <Layout>
      <div className={styles.header}>
        <Input
          variant="search"
          value={keyword}
          onChange={handleKeywordChange}
          placeholder="검색어를 입력해주세요"
        />
        <div className={styles.buttonContainer}>
          <button
            className={`${styles.filter} ${
              order === 'createdAt' ? styles.active : ''
            }`}
            onClick={handleLatestClick}
          >
            최신순
          </button>
       
          <button 
            className={`${styles.filter} ${
              order === 'calorie' ? styles.active : ''
            }`}
            onClick={handleCalorieClick}
          >
            칼로리순
          </button>
          <Button onClick={() => setIsCreateFoodOpen(true)}>추가하기</Button>
          <Modal
            title="칼로리 기록하기"
            isOpen={isCreateFoodOpen}
            onClose={() => setIsCreateFoodOpen(false)}
          >
            <FoodForm onSubmit={handleCreate} />
          </Modal>
        </div>
      </div>
      <FoodList
        items={resultItems}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </Layout>
  );
}

export default App;
