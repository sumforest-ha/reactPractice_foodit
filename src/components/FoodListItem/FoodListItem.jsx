import { useState } from 'react';
import { FoodForm } from '../FoodForm';
import { Modal } from '../Modal';

export function FoodListItem({ item, onUpdate, onDelete }) {
  const { imgUrl, title, calorie, content } = item;
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const dateString = new Date(item.createdAt).toLocaleDateString();

  const handleEditFormSubmit = (data) => {
    onUpdate(item.id, data);
    setIsEditModalOpen(false);
  };

  return (
    <div>
      <img src={imgUrl} alt={item.title} />
      <p>{title}</p>
      <p>{calorie}</p>
      <p>{dateString}</p>
      <p>{content}</p>
      <button onClick={() => setIsEditModalOpen(true)}>수정</button>
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)}>
        <FoodForm food={item} onSubmit={handleEditFormSubmit} />
      </Modal>
      <button
        onClick={() => {
          onDelete(item.id);
        }}
      >
        삭제
      </button>
    </div>
  );
}
