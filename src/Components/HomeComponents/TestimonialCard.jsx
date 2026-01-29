import { Rating, ThinRoundedStar } from "@smastrom/react-rating";
import { useTheme } from "../../Providers/ThemeProvider";

const TestimonialCard = (review) => {
    const { theme } = useTheme();

    const myStyles = {
        itemShapes: ThinRoundedStar,
        activeFillColor: '#2463ea',
        inactiveFillColor: '#2463ea50',
    }

    return (
        <div className="p-8 rounded-2xl shadow-lg flex flex-col justify-between items-center min-h-[350px] transition-all duration-300 bg-white border border-gray-100 mb-10 hover:shadow-xl">
            <div className="relative">
                <img
                    src={review?.photo || 'https://i.ibb.co/ScLz5b5/pic1.jpg'}
                    alt={review?.user_name}
                    className="w-24 h-24 rounded-full mb-6 border-4 border-[#2463ea] object-cover"
                />
                <div className="absolute -bottom-2 -right-2 bg-[#2463ea] p-2 rounded-full text-white">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.899 15.111 16 16.417 16H18.417C18.969 16 19.417 15.552 19.417 15V11.5C19.417 10.948 18.969 10.5 18.417 10.5H15.917C14.707 10.5 13.717 11.49 13.717 12.7V14.7H11.717V12.7C11.717 10.38 13.597 8.5 15.917 8.5H18.417C20.073 8.5 21.417 9.843 21.417 11.5V17.5C21.417 19.433 19.851 21 17.917 21H14.017ZM6.01761 21L6.01761 18C6.01761 16.899 7.11166 16 8.41761 16H10.4176C10.9696 16 11.4176 15.552 11.4176 15V11.5C11.4176 10.948 10.9696 10.5 10.4176 10.5H7.91761C6.70761 10.5 5.71761 11.49 5.71761 12.7V14.7H3.71761V12.7C3.71761 10.38 5.59761 8.5 7.91761 8.5H10.4176C12.0736 8.5 13.4176 9.843 13.4176 11.5V17.5C13.4176 19.433 11.8516 21 9.91761 21H6.01761Z" /></svg>
                </div>
            </div>
            <div className="flex items-center mb-4">
                <Rating
                    style={{ maxWidth: 140 }}
                    itemStyles={myStyles}
                    value={review?.rating}
                    readOnly
                />
            </div>
            <p className="text-center flex-grow mb-6 italic text-gray-600">
                "{review?.review}"
            </p>
            <div className="text-center">
                <p className="font-bold text-xl text-[#2463ea]">{review?.user_name}</p>
                <p className="text-sm font-medium text-gray-400">{review?.event_name}</p>
            </div>
        </div>
    );
};

export default TestimonialCard;