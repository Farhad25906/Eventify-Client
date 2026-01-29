
import image from '../../assets/HomeImages/faq.png'
import TitleAndSubheading from '../../Shared/TitleAndSubheading';
import { motion } from 'framer-motion';
import { useTheme } from '../../Providers/ThemeProvider';

const Faq = () => {
	const { theme } = useTheme();

	return (
		<div className="py-20 px-4 md:px-8 overflow-hidden">
			<TitleAndSubheading title="Frequently Asked Questions" subheading="Got Questions?" />
			<div className="flex flex-col lg:items-center lg:justify-center lg:gap-16 lg:flex-row container mx-auto">
				<motion.div
					initial={{ opacity: 0, x: -100 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
					className="lg:w-1/2"
				>
					<img
						src={image}
						alt="FAQ Illustrations"
						className="rounded-3xl shadow-2xl w-full"
					/>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, x: 100 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
					className="lg:w-1/2 mt-10 lg:mt-0"
				>
					<section className="bg-white text-black rounded-3xl shadow-xl overflow-hidden border border-gray-100">
						<div className="container flex flex-col justify-center px-6 py-12 mx-auto md:p-12">
							<p className="mt-4 mb-8 text-gray-600 leading-relaxed">
								Seamlessly Manage Your Events with Our Comprehensive System. Whether you're booking, organizing, or tracking event performance, our platform simplifies the entire process.
							</p>
							<div className="space-y-6">
								{[
									{
										q: "How does the booking process work for events?",
										a: "The event management system allows users to browse available events, view event details, and make bookings online. Confirmation is sent via email or through the user dashboard."
									},
									{
										q: "Can I manage multiple events at the same time?",
										a: "Yes, the event management system allows administrators and moderators to manage multiple events simultaneously, tracking tasks and participants with ease."
									},
									{
										q: "How can I track event performance?",
										a: "The admin dashboard includes tools to monitor event progress and generate reports on attendance, revenue, and participant feedback."
									}
								].map((item, idx) => (
									<motion.details
										key={idx}
										initial={{ opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.2 * idx }}
										className="w-full border border-gray-100 rounded-2xl bg-white shadow-sm group"
									>
										<summary className="px-6 py-6 cursor-pointer focus:outline-none font-semibold text-lg list-none flex justify-between items-center group-hover:bg-[#2463ea]/5 transition-colors">
											{item.q}
											<span className="text-2xl transition-transform group-open:rotate-45 text-[#2463ea]">+</span>
										</summary>
										<p className="px-6 py-6 pt-0 leading-relaxed text-gray-600">
											{item.a}
										</p>
									</motion.details>
								))}
							</div>
						</div>
					</section>
				</motion.div>
			</div>
		</div>
	);
};

export default Faq;