import { useDispatch } from "react-redux";
import { useId } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { addTask, updateTask } from "../../redux/tasks/tasksSlice";
import css from "./TaskForm.module.css";

const TaskForm = ({ task, onClose }) => {
  const dispatch = useDispatch();
  const fieldId = useId();
  const isEditing = Boolean(task);

  const initValues = {
    title: task?.title ?? "",
    description: task?.description ?? "",
    category: task?.category ?? "Study",
    priority: task?.priority ?? "Medium",
    dueDate: task?.dueDate ?? "",
  };

  const FeedbackSchema = Yup.object().shape({
    title: Yup.string()
      .min(3, "Too Short!")
      .max(50, "Too Long!")
      .required("Required"),
    description: Yup.string().max(500, "Too Long!"),
    category: Yup.string().required(),
    priority: Yup.string().required(),
    dueDate: Yup.string().notRequired(),
  });

  const handleSubmit = (values, { resetForm }) => {
    if (isEditing) {
      dispatch(
        updateTask({
          id: task.id,
          ...values,
        })
      );
      onClose?.();
    } else {
      dispatch(addTask(values));
      resetForm();
    }
  };

  return (
    <Formik
      initialValues={initValues}
      onSubmit={handleSubmit}
      validationSchema={FeedbackSchema}
      enableReinitialize
    >
      <Form className={`${css.form} ${isEditing ? css.editForm : ""}`}>
        {!isEditing && <h2 className={css.heading}>Add new task</h2>}
        <label htmlFor={`${fieldId}-title`} className={css.label}>
          Title
        </label>
        <Field
          type="text"
          name="title"
          id={`${fieldId}-title`}
          className={css.input}
          placeholder="Enter task title..."
        />
        <ErrorMessage
          name="title"
          component="span"
          className={css.errorMessage}
        />

        <label htmlFor={`${fieldId}-description`} className={css.label}>
          Description
        </label>
        <Field
          as="textarea"
          name="description"
          id={`${fieldId}-description`}
          className={css.textarea}
          placeholder="Enter description..."
          rows={4}
        />
        <ErrorMessage
          name="description"
          component="span"
          className={css.errorMessage}
        />

        <div className={css.filters}>
          <div className={css.labelsRow}>
            <label htmlFor={`${fieldId}-category`}>Category</label>
            <label htmlFor={`${fieldId}-priority`}>Priority</label>
          </div>
          <div className={css.selectsRow}>
            <Field as="select" id={`${fieldId}-category`} name="category">
              <option value="Study">Study</option>
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Other">Other</option>
            </Field>
            <Field as="select" id={`${fieldId}-priority`} name="priority">
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </Field>
          </div>
        </div>
        <div className={css.dateWrapper}>
          <label htmlFor={`${fieldId}-dueDate`} className={css.label}>
            Due Date
          </label>
          <Field
            type="date"
            name="dueDate"
            id={`${fieldId}-dueDate`}
            className={css.dateInput}
          />
          <ErrorMessage
            name="dueDate"
            component="span"
            className={css.errorMessage}
          />
        </div>
        <button type="submit" className={css.button}>
          {isEditing ? "Save Changes" : "Add Task"}
        </button>
      </Form>
    </Formik>
  );
};

export default TaskForm;
