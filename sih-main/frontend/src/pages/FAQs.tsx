import { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { mockFAQs } from '@/data/mockData';

const FAQs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get unique categories
  const categories = ['all', ...new Set(mockFAQs.map(faq => faq.category))];

  // Filter FAQs based on search and category
  const filteredFAQs = mockFAQs.filter(faq => {
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-container section-padding-sm">
      <div className="container-width content-width">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <HelpCircle className="h-8 w-8 text-primary mr-3" />
            <h1 className="page-title">Frequently Asked Questions</h1>
          </div>
          <p className="page-subtitle text-width">
            Find answers to common questions about our alumni platform, mentorship program, 
            events, and more. Can't find what you're looking for? Contact us directly.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="glass rounded-2xl p-6 border-0 shadow-lg">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base border-0 bg-muted/50 focus:bg-background"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <div className="flex items-center space-x-2 flex-shrink-0">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Categories:</span>
              </div>
              
              <div className="flex space-x-2">
                {categories.map(category => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? "default" : "secondary"}
                    className={`cursor-pointer hover:opacity-80 transition-all ${
                      selectedCategory === category 
                        ? 'gradient-primary text-white border-0' 
                        : 'hover:bg-muted'
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category === 'all' ? 'All' : category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* FAQs List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {filteredFAQs.length > 0 ? (
            <div className="glass rounded-2xl border-0 shadow-lg overflow-hidden">
              <Accordion type="single" collapsible className="w-full">
                {filteredFAQs.map((faq, index) => (
                  <AccordionItem 
                    key={faq.id} 
                    value={faq.id}
                    className="border-b border-border/50 last:border-b-0"
                  >
                    <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/30 transition-colors text-left">
                      <div className="flex items-start justify-between w-full pr-4">
                        <span className="font-medium text-base">{faq.question}</span>
                        <Badge variant="outline" className="ml-4 flex-shrink-0 text-xs">
                          {faq.category}
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : (
            <div className="text-center py-16 glass rounded-2xl border-0">
              <HelpCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No FAQs Found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search terms or browse all categories.
              </p>
              <Badge
                variant="outline"
                className="cursor-pointer hover:bg-muted"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Show All FAQs
              </Badge>
            </div>
          )}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 py-8 glass rounded-2xl border-0"
        >
          <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-muted-foreground mb-6">
            Can't find the answer you're looking for? Our team is here to help!
          </p>
          <a href="/contact">
            <Badge className="gradient-primary text-white border-0 px-6 py-2 text-base cursor-pointer hover:opacity-90 transition-opacity">
              Contact Support
            </Badge>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQs;