import { useEffect, useRef } from "react"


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
    <form action={submit}>
      <input 
        name="title" 
        defaultValue={food.title} 
        placeholder="이름을 입력하세요." 
        ref={inputRef}
        />
      <input 
        name="calorie" 
        type="number" 
        placeholder="KCal"
        defaultValue={food.calorie} 
      />
      <textarea 
        name="content" 
        placeholder="설명을 입력하세요."
        defaultValue={food.content}
        />
      <button>작성완료</button>
    </form>
  )
}