import { ClickTimer } from 'features/refExamples/ClickTimer'
import { DebouncedLogger } from 'features/refExamples/DebouncedLogger'
import { FocusTracker } from 'features/refExamples/FocusTracker'
import { PreviousInput } from 'features/refExamples/PreviousInput'


export const RefsWidget = () =>
  <div>
    <ClickTimer />
    <PreviousInput />
    <FocusTracker />
    <DebouncedLogger />
  </div>