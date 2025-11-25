import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send, Sparkles, Mail, MessageSquare, User } from "lucide-react";
import AIBackground from "@/components/aioraa/AIBackground";
import Navbar from "@/components/aioraa/Navbar";
import Footer from "@/components/aioraa/Footer";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // In a real app, you would send this to a backend
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 selection:text-white overflow-x-hidden">
      <AIBackground />
      <Navbar />
      
      <main className="relative z-10 pt-32 pb-20 min-h-screen flex items-center">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mb-6 inline-block"
                    >
                         <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-tech uppercase tracking-wider">
                            Get in Touch
                        </span>
                    </motion.div>
                    
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
                        Let's Build the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-teal-400">Future Together</span>
                    </h1>
                    
                    <p className="text-gray-400 text-lg font-light leading-relaxed mb-10 max-w-lg">
                        Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.
                    </p>

                    <div className="space-y-6">
                        {[
                            { icon: Mail, title: "Email Us", text: "contact@aioraa.com" },
                            { icon: MessageSquare, title: "Live Chat", text: "Available 24/7" },
                        ].map((item, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + (i * 0.1), duration: 0.5 }}
                                className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors group"
                            >
                                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold font-display">{item.title}</h3>
                                    <p className="text-gray-400 text-sm font-tech">{item.text}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="relative"
                >
                    {/* Glow Effect Behind Form */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 rounded-2xl blur-lg opacity-30 animate-pulse" />
                    
                    <div className="relative bg-black/80 border border-white/10 backdrop-blur-xl p-8 md:p-10 rounded-2xl shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-teal-500 to-purple-500" />
                        
                        <h2 className="text-2xl font-display font-bold text-white mb-8">Send a Message</h2>
                        
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-400 font-tech text-xs uppercase tracking-widest">Name</FormLabel>
                                                <FormControl>
                                                    <div className="relative group">
                                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
                                                        <Input 
                                                            placeholder="John Doe" 
                                                            {...field} 
                                                            className="bg-white/5 border-white/10 pl-10 h-12 focus:border-purple-500/50 focus:ring-purple-500/20 transition-all duration-300 rounded-lg text-white placeholder:text-gray-600 font-tech" 
                                                        />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-400 font-tech text-xs uppercase tracking-widest">Email</FormLabel>
                                                <FormControl>
                                                    <div className="relative group">
                                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
                                                        <Input 
                                                            placeholder="john@example.com" 
                                                            {...field} 
                                                            className="bg-white/5 border-white/10 pl-10 h-12 focus:border-purple-500/50 focus:ring-purple-500/20 transition-all duration-300 rounded-lg text-white placeholder:text-gray-600 font-tech" 
                                                        />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="subject"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-400 font-tech text-xs uppercase tracking-widest">Subject</FormLabel>
                                            <FormControl>
                                                <div className="relative group">
                                                    <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
                                                    <Input 
                                                        placeholder="How can we help?" 
                                                        {...field} 
                                                        className="bg-white/5 border-white/10 pl-10 h-12 focus:border-purple-500/50 focus:ring-purple-500/20 transition-all duration-300 rounded-lg text-white placeholder:text-gray-600 font-tech" 
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-400 font-tech text-xs uppercase tracking-widest">Message</FormLabel>
                                            <FormControl>
                                                <Textarea 
                                                    placeholder="Tell us about your project..." 
                                                    {...field} 
                                                    className="bg-white/5 border-white/10 min-h-[120px] focus:border-purple-500/50 focus:ring-purple-500/20 transition-all duration-300 rounded-lg text-white placeholder:text-gray-600 font-tech resize-none p-4" 
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <Button 
                                    type="submit" 
                                    className="w-full h-12 bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500 text-white font-bold tracking-wide rounded-lg transition-all duration-300 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 group relative overflow-hidden"
                                >
                                    <span className="absolute inset-0 w-full h-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                    <span className="relative flex items-center justify-center gap-2">
                                        Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </span>
                                </Button>
                            </form>
                        </Form>
                    </div>
                </motion.div>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
