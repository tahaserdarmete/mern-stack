import {AiOutlineClose} from "react-icons/ai";
import {GrUpdate} from "react-icons/gr";
import {useDispatch} from "react-redux";
import {deletePostAction} from "../redux/actions/post";
import {toast} from "react-toastify";

const HomeCard = ({post}) => {
  const dispatch = useDispatch();

  const deletePost = (id) => {
    dispatch(deletePostAction(id));
    toast.success("Post başarıyla silindi.", {
      position: "top-right",
      autoClose: 2000,
    });
  };
  const updatePost = (id) => {
    dispatch({type: "MODAL", payload: {open: true, updateId: id}});
  };

  return (
    <div className="relative w-1/4 border p-3 rounded-md bg-gray-50">
      <div className="font-bold text-xl">{post?.title}</div>
      <div className="text-gray-700 text-sm">{post?.description}</div>
      <div className="flex items-center justify-between mt-4">
        <span className="text-xs text-gray-500">{post?.user}</span>
        <span className="text-xs text-gray-500">
          {new Date(post?.date).toLocaleDateString("tr", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
          })}
        </span>
      </div>

      <div className="absolute top-3 right-3 flex items-center space-x-3">
        <AiOutlineClose
          onClick={() => deletePost(post._id)}
          size={20}
          className="bg-red-500 rounded-full text-white p-1 cursor-pointer"
        />
        <GrUpdate
          onClick={() => updatePost(post._id)}
          size={20}
          className="bg-green-500 rounded-full text-white p-1 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default HomeCard;
