// import { createRef, memo, useEffect, useState, type JSX, type RefObject } from "react"

// type Field = {
//     fieldType?: "input" | "inputWithVariants"
//     label: string
//     description?: string
//     Component?: React.FC<Field>,
//     defaultValue: 
// }

// type AutoFormData = {
//     onSubmit: (payload: any) => void, 
//     fields: Field[]
// }


// const AutoForm = memo((props: AutoFormData) => {
//     const [fieldRefs, setFieldRefs] = useState<null|RefObject[]>(Array.from(null, props.fields.length))
//     const [fieldsElements, setFieldElements] = useState<JSX.Element[] | undefined[]>([]);

//     useEffect(() => {
//         const refs: RefObject[] = []
//         const jsxElements = props.fields.map(field => {
//             const fieldRef = createRef();
//             if (field.Component) {
//                 const jsxEl = (<field.Component ref={fieldRef} {...props}/>)
//                 refs.push(fieldRef)
//                 return jsxEl
//             }
//             else {

//             }
//         setFieldRefs(refs)
//         })
//         setFieldElements(jsxElements)
//     }, [])

//     return (
//         <div style={{height: "80vh", borderRadius: 13, }}>
//             {fieldsElements}
//         </div>
//     )
// })
