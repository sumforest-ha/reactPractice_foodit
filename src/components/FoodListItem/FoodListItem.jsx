import { useState } from 'react';

import { Modal } from '@/components/Modal';
import { FoodForm } from '@/components/FoodForm';
import styles from './FoodListItem.module.css';
import Button from '@/components/Button';

export function FoodListItem({ item, onUpdate, onDelete }) {
  const { imgUrl, title, calorie, content } = item;
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // const dateString = new Date(item.createdAt).toLocaleDateString();

  const handleEditFormSubmit = (data) => {
    onUpdate(item.id, data);
    setIsEditModalOpen(false);
  };

  return (
    <div className={styles.foodListItem}>
      <img className={styles.image} src={imgUrl} alt={item.title} />
      <div className={styles.container}>
        <div className={styles.titleContainer}>
          <span className={styles.title}>{title}</span>
          <span className={styles.calorie}>{calorie}kcal</span>
        </div>
        <div className={styles.content}>{content}</div>
        <div className={styles.footer}>
          <div className={styles.date}>
            {new Date(item.updatedAt).toLocaleDateString()}
          </div>
          <div className={styles.buttonContainer}>
            <Button 
              variant="outlinePrimary"
              onClick={() => setIsEditModalOpen(true)}
            >
              수정
            </Button>
            <Modal
              title="칼로리 수정하기"
              isOpen={isEditModalOpen}
              onClose={() => setIsEditModalOpen(false)}
            >
              <FoodForm food={item} onSubmit={handleEditFormSubmit} />
            </Modal>
            <Button
              variant="outlineSecondary"
              onClick={() => {
                onDelete(item.id);
              }}
            >
              삭제
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
