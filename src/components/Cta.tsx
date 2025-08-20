// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T12:40:07.228Z
// Section: cta
// Category: cta
// Template ID: cta-c001
// Page: home
// Component: Cta

export default function CTA() {
  const stats = [
    { value: '100K+', label: 'Active Users', icon: Users },
    { value: '99.99%', label: 'Uptime', icon: Shield },
    { value: '1000+', label: 'Integrations', icon: Zap },
    { value: '24/7', label: 'Support', icon: Sparkles }
  ]

  return (
    <section className='py-24 bg-gradient-to-r from-[#0077B6] to-[#00A8E8] text-white'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <div>
            <h2 className='text-4xl font-bold mb-4'>Unlock the Power of Open Banking</h2>
            <p className='text-lg mb-8'>Our open banking platform connects you to a world of financial opportunities. Seamlessly integrate with leading banks and fintech providers.</p>
            <Button variant='primary' className='mr-4'>Get Started</Button>
            <Button variant='secondary'>Learn More</Button>
          </div>
          <div>
            <Card className='shadow-lg'>
              <CardContent>
                <div className='grid grid-cols-2 gap-4'>
                  {stats.map((stat, index) => (
                    <div key={index} className='flex items-center'>
                      <stat.icon className='w-8 h-8 mr-4' />
                      <div>
                        <div className='text-2xl font-bold'>{stat.value}</div>
                        <div className='text-gray-500'>{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}