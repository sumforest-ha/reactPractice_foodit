import { useEffect, useRef } from "react"
import styles from './FoodForm.module.css';
import Input from "@/components/Input";
import placeholderImage from '../../assets/placeholder.png';
import Textarea from "@/components/Textarea";
import Button from "@/components/Button";


export function FoodForm ({ 

  
  food = {
    title:'',
    imgurl:'',
    calorie: 1,
    content:'',
  }, 
  onSubmit
}) {
  
  const submit = (formData) => {
    const data = Object.fromEntries(formData.entries())
    onSubmit(data)
  }
  
  // const submit = (formData) => {
  //   const title = formData.get('title');
  //   const calorie = formData.get('calorie');
  //   const content = formData.get('content');
  //   const data = { title, calorie, content };
  // };
  const inputRef = useRef(null)
  
  useEffect(()=>{
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])
  
  return(
    <form className={styles.form} action={submit}>
      <div className={styles.container}>
        <img className={styles.image} src={placeholderImage} alt="image" />
        <div className={styles.inputContainer}>
          <div className={styles.titleContainer}>
          <Input
            className={styles.title} 
            name="title" 
            ref={inputRef}
            defaultValue={food.title} 
            placeholder="음식 이름"
            />
          <Input
            className={styles.calorie}
            name="calorie" 
            type="number" 
            defaultValue={food.calorie} 
            placeholder="칼로리 (KCal)"
            
          />
          </div>
          <Textarea
            className={styles.content} 
            name="content" 
            defaultValue={food.content}
            placeholder="내용을 작성해 주세요."
          />
        </div>
      </div>
      <div className={styles.buttonContainer}>
        <Button>작성</Button>
      </div>
    </form>
  )
}