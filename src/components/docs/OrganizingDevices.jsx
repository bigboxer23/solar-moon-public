import { Link } from 'react-router';

import addDevice from '../../assets/docs/organizing/addDevice.jpg';
import existingDevice from '../../assets/docs/organizing/existingDevice.jpg';
import newSiteDialog from '../../assets/docs/organizing/newSiteDialog.jpg';
import newSiteDropDown from '../../assets/docs/organizing/newSiteDropDown.jpg';
import Step from './Step';

export default function OrganizingDevices() {
  return (
    <div>
      <div className='mb-8 flex text-2xl font-bold sm:text-4xl'>
        Organizing devices into a{'\u00a0'}
        <span className='text-brand-primary'>site</span>
      </div>
      <div>
        <Step
          content={
            <div>
              Devices can be organized into a site, which allows collected data
              for all devices to be combined into an aggregated view. Placing
              devices together provides a convenient way to see all data from a
              particular location within a single view. It also allows for more
              direct comparison of devices which should have similar output (e.g
              co-located). Sites also offer the ability to define a physical
              location where they exist so weather information such as
              temperature, UV index, and current conditions can be collected and
              stored with device data. By default, devices are placed into a{' '}
              <span
                className='font-bold
          text-brand-primary'
              >
                No Site
              </span>{' '}
              group.
            </div>
          }
          title='What is the purpose of a site?'
        />
        <Step
          content={
            <div>
              Navigate to manage{'\u00a0'}
              <Link
                className='text-brand-primary underline'
                to='https://app.solarmoonanalytics.com/manage'
              >
                page
              </Link>
            </div>
          }
          number={1}
          title='Setting up a site'
        />
        <Step
          content={
            <div>
              Click on the site drop down and select New Site.
              <img
                alt='brand'
                className='object-fill ps-3 pe-5 pt-4'
                src={newSiteDropDown}
              />
            </div>
          }
          number={2}
          title='Open new site dialog'
        />
        <Step
          content={
            <div>
              Fill in the information requested in the dialog. Location data
              will be used to fetch localized weather data which will be shown
              and stored with the site and associated devices.
              <img
                alt='brand'
                className='object-fill ps-3 pe-5 pt-4'
                src={newSiteDialog}
              />
            </div>
          }
          number={3}
          title='Fill required site information'
        />
        <Step
          content={
            <div>
              Once the site is created, devices can be added in two different
              ways:
              <ul className='ms-6 list-disc'>
                <li>
                  For new devices, clicking the{' '}
                  <span
                    className='font-bold
          text-brand-primary'
                  >
                    Add Device
                  </span>{' '}
                  button will show the device creation dialog.
                  <img
                    alt='brand'
                    className='object-fill ps-3 pe-8 pt-4 pb-8'
                    src={addDevice}
                  />
                </li>
                <li>
                  For existing devices, navigate back to the{' '}
                  <span
                    className='font-bold
          text-brand-primary'
                  >
                    No Site
                  </span>{' '}
                  group. Devices will have a Site selector which can be used to
                  move the device into the newly created site.
                  <img
                    alt='brand'
                    className='object-fill ps-3 pe-8 pt-4'
                    src={existingDevice}
                  />
                </li>
              </ul>
            </div>
          }
          number={4}
          title='Add devices to the site'
        />
      </div>
    </div>
  );
}
