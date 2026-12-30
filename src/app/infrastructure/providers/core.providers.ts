import { makeEnvironmentProviders } from '@angular/core';
import { ContactRepository } from '@core/repositories/contact.repository';
import { ProfileRepository } from '@core/repositories/profile.repository';
import { ContactHttpRepository } from '@data/repositories/contact-http.repository';
import { ProfileStaticRepository } from '@data/repositories/profile-static.repository';

export function provideCoreFeature() {
  return makeEnvironmentProviders([
    { provide: ProfileRepository, useExisting: ProfileStaticRepository },
    { provide: ContactRepository, useExisting: ContactHttpRepository },
  ]);
}
